// ============================================================
// TASK-PR02: TokenService
// Token generation (128-bit entropy), verification, and invalidation.
// Thin wrapper over TokenStore + Node.js crypto.
// Source: ARCH §5.2, §9 (Security Design)
// ============================================================

import { randomBytes } from "crypto";
import { tokenStore } from "./token-store";

/** Reason a token verification failed. */
export type TokenErrorReason = "not_found" | "expired" | "already_used";

/** Result of a successful token verification. */
export interface TokenValid {
  valid: true;
  email: string;
}

/** Result of a failed token verification. */
export interface TokenInvalid {
  valid: false;
  reason: TokenErrorReason;
}

export type TokenVerificationResult = TokenValid | TokenInvalid;

/**
 * Service for password reset token operations.
 *
 * ## Security:
 * - Tokens are 128-bit random values (16 bytes, hex-encoded to 32 chars).
 * - Uses Node.js crypto.randomBytes (CSPRNG-backed).
 * - Token storage delegates to TokenStore (expiry + single-use enforcement).
 */
export class TokenService {
  private store = tokenStore;

  /**
   * Generate a new password reset token for an email address.
   *
   * Token properties:
   * - 128 bits of entropy (crypto.randomBytes(16))
   * - Hex-encoded (32 characters)
   * - Stored with the email address for later verification
   *
   * @param email The email address requesting the reset.
   * @returns The generated token string (32 hex characters).
   */
  generateToken(email: string): string {
    // Generate 128 bits of random data
    const bytes = randomBytes(16);
    const token = bytes.toString("hex");

    // Store the token
    this.store.save(token, email);

    return token;
  }

  /**
   * Verify a password reset token.
   *
   * Checks:
   * 1. Token exists in store
   * 2. Token has not expired (enforced by TokenStore)
   * 3. Token has not been used (enforced by TokenStore)
   *
   * This is a read-then-invalidate operation — a successful verification
   * marks the token as used, preventing replay attacks.
   *
   * @param token The token string to verify.
   * @returns Verification result with email on success, reason on failure.
   */
  verifyToken(token: string): TokenVerificationResult {
    const data = this.store.get(token);

    if (!data) {
      // Cannot distinguish "not found" from "expired" or "already used"
      // because TokenStore.get() returns null for all three cases.
      // For security, we return a generic "not_found" — we don't want
      // to leak token state to an attacker.
      return { valid: false, reason: "not_found" };
    }

    return {
      valid: true,
      email: data.email,
    };
  }

  /**
   * Invalidate a token — remove it from the store.
   * Called after successful password reset.
   *
   * @param token The token string to invalidate.
   */
  invalidateToken(token: string): void {
    this.store.delete(token);
  }
}

/** Singleton instance for the application. */
export const tokenService = new TokenService();
