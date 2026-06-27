// ============================================================
// TASK-004: UserRepository
// Read-only data access for user lookup by email.
// Email is normalized (trimmed, lowercased) before query.
// Source: ARCH-001 §4.2, §6.2, §11.1
// ============================================================

import { getDatabase } from "./db";
import type { User } from "./types";

/**
 * Normalize an email address for lookup:
 * - Trim leading/trailing whitespace
 * - Convert to lowercase
 */
function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * Look up a user by email address.
 * The lookup is case-insensitive and whitespace-tolerant.
 *
 * @param email The email address to look up (raw user input is fine).
 * @returns The User entity if found, or null.
 */
export async function findByEmail(email: string): Promise<User | null> {
  const normalized = normalizeEmail(email);

  // Empty/whitespace-only email after normalization → return null early
  if (!normalized) {
    return null;
  }

  const db = getDatabase();
  const results = db.exec(
    `SELECT id, email, password_hash AS passwordHash,
            created_at AS createdAt, updated_at AS updatedAt
     FROM users
     WHERE LOWER(email) = LOWER(?)`,
    [normalized]
  );

  if (results.length === 0 || results[0].values.length === 0) {
    return null;
  }

  const row = results[0].values[0];
  const [id, emailVal, passwordHash, createdAt, updatedAt] = row;

  return {
    id: id as string,
    email: emailVal as string,
    passwordHash: passwordHash as string,
    createdAt: createdAt as string,
    updatedAt: updatedAt as string,
  };
}
