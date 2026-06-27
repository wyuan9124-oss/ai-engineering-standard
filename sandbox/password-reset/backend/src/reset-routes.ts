// ============================================================
// TASK-PR05: ResetRoutes
// HTTP route handlers for the password reset flow.
// Three endpoints: request, verify, confirm.
// Source: ARCH §7 (API Design), §6.2 (Data Flow)
// ============================================================

import { Router, Request, Response } from "express";
import { tokenService } from "./token-service";
import { emailService } from "./email-service";
import { updatePassword } from "./user-repository-extension";
import { findByEmail } from "../../../login-feature/backend/src/user-repository";
import { hashPassword } from "../../../login-feature/backend/src/password-hasher";
import logger from "../../../login-feature/backend/src/logger";
import { randomUUID } from "crypto";

const router = Router();

// ============================================================
// Validation helpers
// ============================================================

/** Basic email format validation. */
function isValidEmail(email: unknown): email is string {
  if (typeof email !== "string") return false;
  // RFC 5322 simplified: must contain @ with text on both sides
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/** Password strength validation per BR-003. */
function isStrongPassword(password: unknown): password is string {
  if (typeof password !== "string") return false;
  if (password.length < 8) return false;
  // Must contain at least one letter
  if (!/[a-zA-Z]/.test(password)) return false;
  // Must contain at least one digit
  if (!/[0-9]/.test(password)) return false;
  return true;
}

/** Validate token format: 32 hex characters. */
function isValidTokenFormat(token: unknown): token is string {
  if (typeof token !== "string") return false;
  return /^[0-9a-f]{32}$/.test(token);
}

// ============================================================
// POST /api/auth/reset-request
// ============================================================

/**
 * Request a password reset.
 *
 * ## Enumeration Prevention (NFR-S005):
 * Returns the SAME response regardless of whether the email is registered.
 * - Same HTTP status (200)
 * - Same response body
 * - Same execution time (no early return)
 *
 * ## Security:
 * - Input validated at boundary (Security Mandate S1)
 * - No user data leaked in response
 */
router.post("/api/auth/reset-request", async (req: Request, res: Response) => {
  const correlationId = randomUUID();
  const { email } = req.body;

  logger.info({ correlationId, operation: "reset-request" }, "Password reset requested");

  // Validate email format (S1: Input Validation)
  if (!isValidEmail(email)) {
    logger.warn({ correlationId, operation: "reset-request" }, "Invalid email format");
    res.status(400).json({ error: "Please provide a valid email address." });
    return;
  }

  const normalizedEmail = email.trim().toLowerCase();

  // Always generate a token and "send" email — even if user doesn't exist.
  // This prevents timing-based enumeration.
  // For unregistered emails, the token is orphaned (no user to match it to).
  const token = tokenService.generateToken(normalizedEmail);

  try {
    await emailService.sendResetEmail(normalizedEmail, token);
  } catch (err) {
    logger.error({ correlationId, operation: "reset-request", err }, "Email sending failed");
    // Still return success — don't leak email delivery status
  }

  // ALWAYS return the same message (enumeration prevention)
  logger.info({ correlationId, operation: "reset-request" }, "Reset request completed");
  res.json({
    message: "If this email is registered, a password reset link has been sent.",
  });
});

// ============================================================
// GET /api/auth/reset-verify
// ============================================================

/**
 * Verify a password reset token.
 *
 * Returns 200 with `{ valid: true }` if the token is valid.
 * Returns 400 with an error message otherwise.
 *
 * ## Error message policy:
 * - Expired: Tell the user ("expired" — actionable, they can request a new one).
 * - Not found / already used: Generic error (don't leak token state).
 */
router.get("/api/auth/reset-verify", (req: Request, res: Response) => {
  const correlationId = randomUUID();
  const token = req.query.token;

  logger.info({ correlationId, operation: "reset-verify" }, "Token verification requested");

  // Validate token format (S1: Input Validation)
  if (!isValidTokenFormat(token)) {
    logger.warn({ correlationId, operation: "reset-verify" }, "Invalid token format");
    res.status(400).json({ error: "Invalid or missing reset token." });
    return;
  }

  const result = tokenService.verifyToken(token);

  if (!result.valid) {
    // Distinguish expired from other failures for better UX
    if (result.reason === "expired") {
      logger.info({ correlationId, operation: "reset-verify" }, "Token expired");
      res.status(400).json({
        error: "This reset link has expired. Please request a new one.",
      });
    } else {
      // "not_found" or "already_used" — generic response
      logger.info({ correlationId, operation: "reset-verify" }, "Token invalid");
      res.status(400).json({
        error: "This reset link is invalid or has already been used.",
      });
    }
    return;
  }

  logger.info({ correlationId, operation: "reset-verify" }, "Token valid");
  res.json({ valid: true });
});

// ============================================================
// POST /api/auth/reset-confirm
// ============================================================

/**
 * Confirm password reset — set a new password.
 *
 * Sequence:
 * 1. Validate token and inputs
 * 2. Verify token is valid
 * 3. Validate password strength
 * 4. Look up user by email (from token)
 * 5. Hash new password
 * 6. Update password in database
 * 7. Invalidate token
 *
 * ## Security:
 * - Token verified FIRST (before any user lookup)
 * - Password never logged (Security Mandate L4)
 * - Token invalidated even if password update fails? NO — only on success.
 *   If DB fails, user can retry with same token.
 */
router.post("/api/auth/reset-confirm", async (req: Request, res: Response) => {
  const correlationId = randomUUID();
  const { token, password } = req.body;

  logger.info({ correlationId, operation: "reset-confirm" }, "Password reset confirmation requested");

  // ---- 1. Validate inputs ----

  if (!isValidTokenFormat(token)) {
    logger.warn({ correlationId, operation: "reset-confirm" }, "Invalid token format");
    res.status(400).json({ error: "Invalid or missing reset token." });
    return;
  }

  if (!isStrongPassword(password)) {
    logger.warn({ correlationId, operation: "reset-confirm" }, "Weak password");
    res.status(400).json({
      error: "Password must be at least 8 characters with at least one letter and one digit.",
    });
    return;
  }

  // ---- 2. Verify token ----

  const verifyResult = tokenService.verifyToken(token);

  if (!verifyResult.valid) {
    logger.warn({ correlationId, operation: "reset-confirm" }, "Token verification failed");
    res.status(400).json({ error: "This reset link is invalid or has expired." });
    return;
  }

  // ---- 3. Look up user ----

  const user = await findByEmail(verifyResult.email);

  if (!user) {
    // Token was for an email that doesn't exist (orphaned token from
    // enumeration-prevention). Invalidate it.
    logger.warn({ correlationId, operation: "reset-confirm" }, "No user found for token email");
    tokenService.invalidateToken(token);
    res.status(400).json({ error: "This reset link is invalid or has expired." });
    return;
  }

  // ---- 4. Hash new password ----
  // NEVER log the plaintext password (Security Mandate L4)

  const newHash = await hashPassword(password);

  // ---- 5. Update password ----

  const updated = updatePassword(user.id, newHash);

  if (!updated) {
    logger.error({ correlationId, operation: "reset-confirm" }, "Password update failed");
    // Do NOT invalidate token — user should be able to retry
    res.status(500).json({ error: "An error occurred. Please try again." });
    return;
  }

  // ---- 6. Invalidate token (success) ----

  tokenService.invalidateToken(token);

  logger.info({ correlationId, operation: "reset-confirm" }, "Password reset successful");
  res.json({ message: "Your password has been reset. You may now log in with your new password." });
});

export default router;
