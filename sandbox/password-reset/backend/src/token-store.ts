// ============================================================
// TASK-PR01: TokenStore
// In-memory token storage with expiry enforcement (60 min) and
// single-use semantics. No external dependencies.
// Source: ARCH §5.2, §6.1
// ============================================================

import { randomUUID } from "crypto";

/** Data stored for each reset token. */
export interface TokenData {
  /** The reset token (32 hex characters, 128-bit). */
  token: string;
  /** The email address this token was issued for. */
  email: string;
  /** Epoch milliseconds when the token was created. */
  createdAt: number;
  /** Whether the token has been used. Single-use enforcement. */
  used: boolean;
}

/** Token lifetime in milliseconds (60 minutes). */
const TOKEN_LIFETIME_MS = 60 * 60 * 1000;

/**
 * In-memory token store.
 *
 * ## Design decisions:
 * - In-memory Map — tokens are ephemeral and short-lived.
 * - Expiry check on get() — no background cleanup needed.
 * - Single-use enforcement — `used` flag set to true on first get().
 */
export class TokenStore {
  private store = new Map<string, TokenData>();

  /**
   * Save a token to the store.
   *
   * @param token The token string.
   * @param email The associated email address.
   */
  save(token: string, email: string): void {
    const data: TokenData = {
      token,
      email,
      createdAt: Date.now(),
      used: false,
    };
    this.store.set(token, data);
  }

  /**
   * Retrieve and validate a token.
   *
   * Enforces:
   * 1. Token must exist.
   * 2. Token must not be expired (60 minutes from creation).
   * 3. Token must not have been used (single-use).
   *
   * On success, marks the token as used before returning.
   *
   * @param token The token string to look up.
   * @returns TokenData if valid, null if not found, expired, or already used.
   */
  get(token: string): TokenData | null {
    const data = this.store.get(token);

    if (!data) {
      return null;
    }

    // Check expiry
    const age = Date.now() - data.createdAt;
    if (age > TOKEN_LIFETIME_MS) {
      // Expired — clean up immediately
      this.store.delete(token);
      return null;
    }

    // Check single-use
    if (data.used) {
      return null;
    }

    // Mark as used BEFORE returning (prevents race within single-threaded Node.js)
    data.used = true;

    return data;
  }

  /**
   * Delete a token from the store.
   * Idempotent — does nothing if token doesn't exist.
   *
   * @param token The token string to delete.
   */
  delete(token: string): void {
    this.store.delete(token);
  }

  /**
   * Get the number of tokens currently in the store.
   * For testing and diagnostics only.
   */
  get size(): number {
    return this.store.size;
  }

  /**
   * Clean up all expired tokens.
   * Called periodically or on-demand.
   * @returns Number of tokens removed.
   */
  cleanup(): number {
    let removed = 0;
    const now = Date.now();
    for (const [token, data] of this.store) {
      if (now - data.createdAt > TOKEN_LIFETIME_MS) {
        this.store.delete(token);
        removed++;
      }
    }
    return removed;
  }
}

/** Singleton instance for the application. */
export const tokenStore = new TokenStore();
