// ============================================================
// TASK-006: AuthService
// Core credential verification logic.
// - NEVER distinguishes "user not found" from "wrong password".
// - ALWAYS runs a hash comparison for constant execution time.
// - Zero knowledge of HTTP, cookies, or sessions.
// Source: ARCH-001 §4.2, §5.2, §9 (TR1)
// ============================================================

import { findByEmail } from "./user-repository";
import { verifyPassword, getDummyHash } from "./password-hasher";
import type { AuthResult } from "./types";

/**
 * Verify user credentials.
 *
 * ## Security guarantees:
 * 1. Returns the **same error** for all credential failures —
 *    never reveals whether the email exists in the system.
 * 2. Execution time is **constant** regardless of outcome:
 *    - User found → hash comparison runs against stored hash.
 *    - User NOT found → hash comparison runs against a dummy hash.
 *    This prevents timing-based user enumeration.
 *
 * @param email Raw email input from the user.
 * @param password Raw password input from the user.
 * @returns AuthResult — either success with user profile, or generic failure.
 */
export async function verifyCredentials(
  email: string,
  password: string
): Promise<AuthResult> {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await findByEmail(normalizedEmail);

  if (user) {
    // User exists — verify against their actual hash
    const match = await verifyPassword(password, user.passwordHash);

    if (match) {
      return {
        success: true,
        user: {
          id: user.id,
          email: user.email,
        },
      };
    }

    // Wrong password — return generic error
    return {
      success: false,
      reason: "invalid_credentials",
    };
  }

  // User NOT found — STILL run hash comparison against a dummy hash
  // to maintain constant execution time and prevent timing-based
  // enumeration attacks.
  await verifyPassword(password, getDummyHash());

  return {
    success: false,
    reason: "invalid_credentials",
  };
}
