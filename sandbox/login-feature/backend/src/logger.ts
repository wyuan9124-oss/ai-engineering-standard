// ============================================================
// TASK-012: Structured Logging
// JSON-formatted logs for authentication events.
// NEVER log plaintext passwords.
// Source: ARCH-001 §5.2, §5.5
// ============================================================

import pino from "pino";
import { config, IS_DEVELOPMENT } from "./config";
import type { AuthLogEvent } from "./types";
import { createHash } from "crypto";

const logger = pino({
  level: config.logLevel,
  ...(IS_DEVELOPMENT
    ? {
        transport: {
          target: "pino-pretty",
          options: { colorize: true, translateTime: "SYS:HH:MM:ss.l" },
        },
      }
    : {}),
});

export default logger;

// ============================================================
// Auth-specific logging helpers
// ============================================================

/**
 * Returns a SHA-256 hash of the email for log correlation without
 * storing PII in plaintext.
 */
export function hashEmail(email: string): string {
  return createHash("sha256").update(email.toLowerCase().trim()).digest("hex");
}

interface AuthLogContext {
  event: AuthLogEvent;
  emailHash?: string;
  userId?: string;
  ip?: string;
  userAgent?: string;
  reason?: string;
}

/**
 * Log an authentication event in structured format.
 * **Never pass the plaintext password to this function.**
 */
export function logAuthEvent(ctx: AuthLogContext): void {
  const payload: Record<string, unknown> = {
    event: ctx.event,
    timestamp: new Date().toISOString(),
  };

  if (ctx.emailHash) payload.email_hash = ctx.emailHash;
  if (ctx.userId) payload.user_id = ctx.userId;
  if (ctx.ip) payload.ip = ctx.ip;
  if (ctx.userAgent) payload.user_agent = ctx.userAgent;
  if (ctx.reason) payload.reason = ctx.reason;

  switch (ctx.event) {
    case "login_success":
      logger.info(payload, "User logged in successfully");
      break;
    case "login_failure":
      logger.warn(payload, "Login attempt failed");
      break;
    case "logout":
      logger.info(payload, "User logged out");
      break;
    case "session_expired":
      logger.warn(payload, "Session expired");
      break;
    case "rate_limit_triggered":
      logger.warn(payload, "Rate limit triggered");
      break;
    default:
      logger.info(payload);
  }
}
