// ============================================================
// TASK-007: SessionManager
// Session lifecycle management: create, validate, destroy.
// Enforces idle and absolute timeout expiry.
// Source: ARCH-001 §4.2, §5.3, §7.1, §7.3
// ============================================================

import crypto from "crypto";
import sessionStore from "./session-store";
import {
  SESSION_IDLE_TIMEOUT_MS,
  SESSION_ABSOLUTE_TIMEOUT_MS,
} from "./config";
import logger from "./logger";
import { logAuthEvent } from "./logger";
import type { Session, SessionData } from "./types";

// ============================================================
// Token generation
// ============================================================

/**
 * Generate a cryptographically secure session token.
 * 128 bits of entropy → 32 hex chars → base64url-encoded.
 */
function generateToken(): string {
  return crypto.randomBytes(32).toString("base64url");
}

// ============================================================
// Session TTL calculation
// ============================================================

/**
 * Session TTL in seconds: the shorter of the remaining idle time
 * and the remaining absolute time.
 */
function calculateTtlSeconds(data: SessionData): number {
  const now = Date.now();

  const idleRemaining =
    data.lastAccessedAt + SESSION_IDLE_TIMEOUT_MS - now;
  const absoluteRemaining =
    data.createdAt + SESSION_ABSOLUTE_TIMEOUT_MS - now;

  const remaining = Math.min(idleRemaining, absoluteRemaining);
  return Math.max(0, Math.floor(remaining / 1000));
}

// ============================================================
// Public API
// ============================================================

/**
 * Create a new session for a user.
 * Called after successful credential verification.
 *
 * @param userId The authenticated user's ID.
 * @param email The authenticated user's email.
 * @returns The created Session with token and metadata.
 */
export async function createSession(
  userId: string,
  email: string
): Promise<Session> {
  const token = generateToken();
  const now = Date.now();

  const data: SessionData = {
    userId,
    email,
    createdAt: now,
    lastAccessedAt: now,
  };

  const ttlSeconds = calculateTtlSeconds(data);
  await sessionStore.set(token, data, ttlSeconds);

  logger.info({ userId, token: token.substring(0, 8) + "..." }, "Session created");

  return { token, data };
}

/**
 * Validate a session token.
 * Returns the session if valid, or null if expired/invalid.
 * Updates `lastAccessedAt` on each successful validation
 * and refreshes the TTL in the store.
 *
 * @param token Session token from the cookie.
 * @returns The Session if valid, or null.
 */
export async function validateSession(
  token: string
): Promise<Session | null> {
  if (!token || typeof token !== "string") {
    return null;
  }

  const data = await sessionStore.get(token);
  if (!data) {
    return null;
  }

  const now = Date.now();

  // Check absolute timeout (takes priority)
  if (now - data.createdAt > SESSION_ABSOLUTE_TIMEOUT_MS) {
    await sessionStore.delete(token);
    logAuthEvent({
      event: "session_expired",
      userId: data.userId,
      reason: "absolute",
    });
    return null;
  }

  // Check idle timeout
  if (now - data.lastAccessedAt > SESSION_IDLE_TIMEOUT_MS) {
    await sessionStore.delete(token);
    logAuthEvent({
      event: "session_expired",
      userId: data.userId,
      reason: "idle",
    });
    return null;
  }

  // Session is valid — update lastAccessedAt and refresh TTL
  const updatedData: SessionData = {
    ...data,
    lastAccessedAt: now,
  };

  const newTtlSeconds = calculateTtlSeconds(updatedData);
  await sessionStore.set(token, updatedData, newTtlSeconds);

  return { token, data: updatedData };
}

/**
 * Destroy a session by token.
 * Idempotent — does not error if the token doesn't exist.
 *
 * @param token Session token to destroy.
 */
export async function destroySession(token: string): Promise<void> {
  if (!token) return;

  // Get userId for logging before deleting
  const data = await sessionStore.get(token);
  if (data) {
    logAuthEvent({
      event: "logout",
      userId: data.userId,
    });
  }

  await sessionStore.delete(token);
}
