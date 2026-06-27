// ============================================================
// TASK-008: Rate Limiter Middleware
// Fixed-window rate limiting for the login endpoint.
// Per-IP AND per-email limits. Returns 429 with Retry-After.
// Mitigation for the absence of account lockout (PRD §4.2).
// Source: ARCH-001 §5.2, §8.1
// ============================================================

import type { Request, Response, NextFunction } from "express";
import { config } from "./config";
import { logAuthEvent, hashEmail } from "./logger";

// ============================================================
// Fixed-window counter store
// ============================================================

interface WindowEntry {
  count: number;
  windowStart: number; // epoch ms
}

/**
 * Simple in-memory fixed-window rate limiter.
 * For production with multiple instances, replace with a Redis-backed
 * implementation using the same interface.
 */
class RateLimitStore {
  private ipCounters = new Map<string, WindowEntry>();
  private emailCounters = new Map<string, WindowEntry>();

  /** Clean up expired windows (called on each check). */
  private cleanup(map: Map<string, WindowEntry>, now: number): void {
    const windowMs = 60_000; // 1 minute windows
    for (const [key, entry] of map) {
      if (now - entry.windowStart > windowMs) {
        map.delete(key);
      }
    }
  }

  /**
   * Check and increment a rate-limited key.
   * @returns The current count after incrementing, and when the window resets.
   */
  checkAndIncrement(
    map: Map<string, WindowEntry>,
    key: string,
    limit: number
  ): { allowed: boolean; current: number; resetInSeconds: number } {
    const now = Date.now();
    const windowMs = 60_000;

    // Cleanup stale entries periodically
    this.cleanup(map, now);

    const entry = map.get(key);

    if (!entry || now - entry.windowStart > windowMs) {
      // New window
      map.set(key, { count: 1, windowStart: now });
      return { allowed: true, current: 1, resetInSeconds: 60 };
    }

    entry.count++;
    const resetInSeconds = Math.ceil(
      (entry.windowStart + windowMs - now) / 1000
    );

    if (entry.count > limit) {
      return { allowed: false, current: entry.count, resetInSeconds };
    }

    return { allowed: true, current: entry.count, resetInSeconds };
  }

  /** Check per-IP rate limit. */
  checkIp(ip: string): {
    allowed: boolean;
    current: number;
    resetInSeconds: number;
  } {
    return this.checkAndIncrement(
      this.ipCounters,
      ip,
      config.rateLimit.perIpPerMin
    );
  }

  /** Check per-email rate limit. */
  checkEmail(email: string): {
    allowed: boolean;
    current: number;
    resetInSeconds: number;
  } {
    const normalized = email.trim().toLowerCase();
    return this.checkAndIncrement(
      this.emailCounters,
      normalized,
      config.rateLimit.perEmailPerMin
    );
  }
}

const rateLimitStore = new RateLimitStore();

// Export for testing
export { rateLimitStore as _rateLimitStore, RateLimitStore };

// ============================================================
// Express middleware
// ============================================================

/**
 * Express middleware that rate-limits login requests.
 * Applied only to POST /api/auth/login.
 *
 * Checks:
 * 1. Per-IP limit (default: 10 req/min)
 * 2. Per-email limit (default: 5 req/min)
 *
 * If either limit is exceeded, returns 429 with Retry-After header.
 */
export function loginRateLimiter(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const email = req.body?.email;

  // Check per-IP limit first
  const ipResult = rateLimitStore.checkIp(ip);
  if (!ipResult.allowed) {
    logAuthEvent({
      event: "rate_limit_triggered",
      ip,
      emailHash: email ? hashEmail(email) : undefined,
    });

    res.setHeader("Retry-After", ipResult.resetInSeconds);
    res.status(429).json({
      error: "Too many attempts. Please try again later.",
    });
    return;
  }

  // Check per-email limit (only if email is provided in the body)
  if (email && typeof email === "string" && email.trim()) {
    const emailResult = rateLimitStore.checkEmail(email);
    if (!emailResult.allowed) {
      logAuthEvent({
        event: "rate_limit_triggered",
        ip,
        emailHash: hashEmail(email),
      });

      res.setHeader("Retry-After", emailResult.resetInSeconds);
      res.status(429).json({
        error: "Too many attempts. Please try again later.",
      });
      return;
    }
  }

  next();
}
