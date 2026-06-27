// ============================================================
// TASK-003: PasswordHasher
// Hashes passwords with bcrypt and verifies with constant-time
// comparison. Pure utility — zero framework dependencies.
// Source: ARCH-001 §4.2, §5.2, §9 (TR1)
// ============================================================

import bcrypt from "bcryptjs";
import { config } from "./config";

// ============================================================
// Pre-computed dummy hash for timing-safe "user not found" path.
// Generated once at module load with the configured cost factor.
// ============================================================

const DUMMY_HASH: string = bcrypt.hashSync(
  "__dummy_constant_time_mitigation__",
  config.bcryptCostFactor
);

/**
 * Hash a plaintext password using bcrypt with the configured cost factor.
 *
 * @param plaintext The plaintext password to hash.
 * @returns The bcrypt hash string (60 characters, e.g. "$2a$12$...").
 */
export async function hashPassword(plaintext: string): Promise<string> {
  return bcrypt.hash(plaintext, config.bcryptCostFactor);
}

/**
 * Verify a plaintext password against a bcrypt hash.
 * Uses bcrypt's built-in constant-time comparison.
 * **Never** use `==` or `===` for hash comparison.
 *
 * This function is safe to call even when the user doesn't exist —
 * pass a dummy hash to maintain constant execution time and prevent
 * timing-based user enumeration.
 *
 * @param plaintext The plaintext password to verify.
 * @param hash The bcrypt hash to compare against.
 * @returns true if the password matches the hash.
 */
export async function verifyPassword(
  plaintext: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(plaintext, hash);
}

/**
 * Returns a pre-computed dummy bcrypt hash.
 * Used by AuthService when the user is not found, to ensure the
 * password verification step still runs (constant-time mitigation).
 */
export function getDummyHash(): string {
  return DUMMY_HASH;
}
