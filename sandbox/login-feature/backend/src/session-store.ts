// ============================================================
// TASK-005: SessionStore
// Session persistence layer with TTL-based expiry.
// - InMemorySessionStore: for development and single-instance.
// - SessionStore interface: allows Redis (or other backends) to be
//   swapped in without changing any calling code.
// Source: ARCH-001 §4.2, §5.3, §5.4, §6.2
// ============================================================

import logger from "./logger";
import type { SessionData } from "./types";

// ============================================================
// Interface
// ============================================================

/**
 * Abstract session store interface.
 * All implementations (in-memory, Redis, DB-backed) must conform
 * to this contract.
 */
export interface SessionStore {
  /**
   * Store session data keyed by token with a TTL.
   * @param token Opaque session identifier.
   * @param data Session payload (userId, timestamps, etc.).
   * @param ttlSeconds Time-to-live in seconds.
   */
  set(token: string, data: SessionData, ttlSeconds: number): Promise<void>;

  /**
   * Retrieve session data by token.
   * Returns null if the token doesn't exist or has expired.
   * @param token Opaque session identifier.
   */
  get(token: string): Promise<SessionData | null>;

  /**
   * Delete a session by token. Idempotent — does not error if the
   * token doesn't exist.
   * @param token Opaque session identifier.
   */
  delete(token: string): Promise<void>;
}

// ============================================================
// In-Memory Implementation
// ============================================================

interface MemoryEntry {
  data: SessionData;
  expiresAt: number; // epoch ms
}

/**
 * In-memory session store backed by a Map.
 * Suitable for development and single-instance deployments.
 * Expired entries are cleaned up lazily (on access) and eagerly
 * (via setTimeout on set).
 */
export class InMemorySessionStore implements SessionStore {
  private store = new Map<string, MemoryEntry>();
  private timers = new Map<string, NodeJS.Timeout>();

  async set(
    token: string,
    data: SessionData,
    ttlSeconds: number
  ): Promise<void> {
    const expiresAt = Date.now() + ttlSeconds * 1000;
    this.store.set(token, { data, expiresAt });

    // Clear any existing timer for this token
    const existing = this.timers.get(token);
    if (existing) clearTimeout(existing);

    // Schedule eager cleanup
    const timer = setTimeout(() => {
      this.store.delete(token);
      this.timers.delete(token);
    }, ttlSeconds * 1000);
    this.timers.set(token, timer);
  }

  async get(token: string): Promise<SessionData | null> {
    const entry = this.store.get(token);
    if (!entry) return null;

    // Lazy expiry check
    if (Date.now() > entry.expiresAt) {
      this.store.delete(token);
      const timer = this.timers.get(token);
      if (timer) {
        clearTimeout(timer);
        this.timers.delete(token);
      }
      return null;
    }

    return entry.data;
  }

  async delete(token: string): Promise<void> {
    this.store.delete(token);
    const timer = this.timers.get(token);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(token);
    }
  }

  /** Number of active sessions (for testing and monitoring). */
  get size(): number {
    return this.store.size;
  }
}

// ============================================================
// Singleton instance
// ============================================================

const sessionStore: SessionStore = new InMemorySessionStore();

export default sessionStore;

// Export the class for testing
export { InMemorySessionStore as _InMemorySessionStore };
