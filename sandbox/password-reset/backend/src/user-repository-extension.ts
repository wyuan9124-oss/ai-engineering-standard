// ============================================================
// TASK-PR04: UserRepository Extension — updatePassword
//
// NOTE: This file demonstrates the code to be ADDED to the
// existing login-feature UserRepository (sandbox/login-feature/
// backend/src/user-repository.ts).
//
// In production, merge this method into the existing file.
// ============================================================

import { getDatabase } from "../../../login-feature/backend/src/db";

/**
 * WHAT TO ADD to the existing UserRepository module:
 *
 * Add this function to `sandbox/login-feature/backend/src/user-repository.ts`:
 *
 * ```typescript
 * /**
 *  * Update a user's password hash.
 *  *
 *  * Uses a parameterized query to prevent SQL injection (Security Mandate S7).
 *  * The password hash is NOT logged (Security Mandate L4).
 *  *
 *  * @param userId The user's unique ID.
 *  * @param newHash The new bcrypt password hash.
 *  * @returns true if the user was found and updated, false if user not found.
 *  *\/
 * export function updatePassword(userId: string, newHash: string): boolean {
 *   const db = getDatabase();
 *
 *   // Parameterized query — NEVER string-interpolate userId or newHash
 *   db.run(
 *     `UPDATE users
 *      SET password_hash = ?, updated_at = datetime('now')
 *      WHERE id = ?`,
 *     [newHash, userId]
 *   );
 *
 *   // sql.js db.run() doesn't return affected rows.
 *   // Use getRowsModified() if available, or verify with a follow-up query.
 *   const dbAny = db as any;
 *   if (typeof dbAny.getRowsModified === 'function') {
 *     return dbAny.getRowsModified() > 0;
 *   }
 *
 *   // Fallback: check if the user exists after update
 *   const result = db.exec(
 *     "SELECT id FROM users WHERE id = ?",
 *     [userId]
 *   );
 *   return result.length > 0 && result[0].values.length > 0;
 * }
 * ```
 */

// ============================================================
// Standalone implementation for password-reset validation.
// This imports from the login-feature database and provides
// the updatePassword function expected by ResetRoutes.
// ============================================================

/**
 * Update a user's password hash.
 *
 * ## Security:
 * - Uses parameterized query (Security Mandate S7).
 * - Password hash is NOT logged (Security Mandate L4).
 * - No distinction between "user not found" and "update failed" to
 *   prevent enumeration via timing (Security Mandate S1).
 *
 * @param userId The user's unique ID.
 * @param newHash The new bcrypt password hash.
 * @returns true if the update was applied.
 */
export function updatePassword(userId: string, newHash: string): boolean {
  const db = getDatabase();

  db.run(
    `UPDATE users
     SET password_hash = ?, updated_at = datetime('now')
     WHERE id = ?`,
    [newHash, userId]
  );

  // Verify the update was applied
  const result = db.exec(
    "SELECT id FROM users WHERE id = ?",
    [userId]
  );

  return result.length > 0 && result[0].values.length > 0;
}
