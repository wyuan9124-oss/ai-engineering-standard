// ============================================================
// Test Setup Utilities
// In-memory database and common helpers for tests.
// ============================================================

import Database from "better-sqlite3";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";

/**
 * Create an in-memory SQLite database with the users table.
 * Returns the database instance.
 */
export function createTestDatabase(): Database.Database {
  const db = new Database(":memory:");
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id          TEXT PRIMARY KEY,
      email       TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at  TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email
      ON users (LOWER(email));
  `);

  return db;
}

/**
 * Seed a test user into the database and return the user.
 */
export function seedTestUser(
  db: Database.Database,
  email: string,
  plainPassword: string
): { id: string; email: string; password: string } {
  const id = uuidv4();
  const passwordHash = bcrypt.hashSync(plainPassword, 4); // Cost 4 for test speed

  db.prepare(
    "INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)"
  ).run(id, email, passwordHash);

  return { id, email, password: plainPassword };
}

/**
 * Override the database module with an in-memory instance.
 * This is done by mocking the db module.
 */
export const TEST_BCRYPT_COST = 4;
