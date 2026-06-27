// ============================================================
// TASK-001: Database — Connection, Migration & Seed
// Uses sql.js (pure JavaScript SQLite — no native compilation).
// Idempotent: safe to run multiple times.
// Source: ARCH-001 §11, TR-001-1 through TR-001-4
// ============================================================

import initSqlJs from "sql.js";
import type { Database as SqlJsDatabase } from "sql.js";
import fs from "fs";
import path from "path";
import { config } from "./config";
import logger from "./logger";
import { v4 as uuidv4 } from "uuid";

let db: SqlJsDatabase;

// ============================================================
// Initialization
// ============================================================

/**
 * Initialize the database.
 * - In production: loads from / saves to a file on disk.
 * - In-memory fallback: used when no file path is configured or for tests.
 *
 * Must be called once at startup before any database operations.
 */
export async function initDatabase(): Promise<void> {
  const SQL = await initSqlJs();

  // Try to load from file; if not possible, create fresh in-memory
  if (config.dbPath && config.dbPath !== ":memory:") {
    try {
      const dir = path.dirname(config.dbPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      if (fs.existsSync(config.dbPath)) {
        const buffer = fs.readFileSync(config.dbPath);
        db = new SQL.Database(buffer);
        logger.info(`Database loaded from ${config.dbPath}`);
      } else {
        db = new SQL.Database();
        logger.info(`Database created (new file): ${config.dbPath}`);
      }
    } catch (err) {
      logger.warn({ err }, "Failed to load database from file, using in-memory");
      db = new SQL.Database();
    }
  } else {
    db = new SQL.Database();
    logger.info("Database initialized in-memory");
  }

  // Ensure WAL-like behavior (sql.js doesn't support PRAGMA, but the
  // data is in-memory so concurrent access is a non-issue).
}

/**
 * Get the current database instance.
 * Throws if initDatabase() has not been called.
 */
export function getDatabase(): SqlJsDatabase {
  if (!db) {
    throw new Error(
      "Database not initialized. Call initDatabase() before using the database."
    );
  }
  return db;
}

/**
 * Save the in-memory database to disk.
 * No-op for in-memory databases (no file path configured).
 */
export function saveDatabase(): void {
  if (!db) return;
  if (config.dbPath && config.dbPath !== ":memory:") {
    try {
      const data = db.export();
      const buffer = Buffer.from(data);
      const dir = path.dirname(config.dbPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(config.dbPath, buffer);
    } catch (err) {
      logger.error({ err }, "Failed to save database to disk");
    }
  }
}

// ============================================================
// Migration
// ============================================================

const MIGRATION_SQL = `
CREATE TABLE IF NOT EXISTS users (
  id          TEXT PRIMARY KEY,
  email       TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email
  ON users (LOWER(email));
`;

let migrated = false;

/**
 * Run database migration. Idempotent — safe to call multiple times.
 */
export function runMigration(): void {
  if (migrated) return;

  logger.info("Running database migration...");
  getDatabase().run(MIGRATION_SQL);
  migrated = true;
  // Save after migration
  saveDatabase();
  logger.info("Database migration complete.");
}

// ============================================================
// Seed Data
// ============================================================

interface SeedAccount {
  email: string;
  password: string;
}

const SEED_ACCOUNTS: SeedAccount[] = [
  { email: "admin@test.local", password: "Test@1234" },
  { email: "user@test.local", password: "Test@1234" },
];

/**
 * Seed test accounts into the database.
 * Idempotent — skips accounts that already exist.
 */
export async function runSeed(
  hashPassword: (plaintext: string) => Promise<string>
): Promise<void> {
  logger.info("Running database seed...");

  const database = getDatabase();
  let seeded = 0;
  let skipped = 0;

  for (const account of SEED_ACCOUNTS) {
    // Check if already exists
    const existing = database.exec(
      "SELECT id FROM users WHERE LOWER(email) = LOWER(?)",
      [account.email]
    );

    if (existing.length > 0 && existing[0].values.length > 0) {
      skipped++;
      logger.info(`  Skipped (exists): ${account.email}`);
      continue;
    }

    const id = uuidv4();
    const passwordHash = await hashPassword(account.password);

    database.run(
      "INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)",
      [id, account.email, passwordHash]
    );
    seeded++;
    logger.info(`  Seeded: ${account.email}`);
  }

  saveDatabase();

  // Verify seed accounts exist
  for (const account of SEED_ACCOUNTS) {
    const result = database.exec(
      "SELECT id, email FROM users WHERE LOWER(email) = LOWER(?)",
      [account.email]
    );
    if (result.length > 0 && result[0].values.length > 0) {
      const row = result[0].values[0];
      logger.info(`  Verified: ${row[1]} (id=${row[0]})`);
    } else {
      logger.error(`  MISSING: ${account.email} — seed verification failed`);
    }
  }

  logger.info(`Database seed complete (seeded=${seeded}, skipped=${skipped}).`);
}

// ============================================================
// Health check
// ============================================================

export function checkDatabaseHealth(): boolean {
  try {
    const result = getDatabase().exec(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='users'"
    );
    return result.length > 0 && result[0].values.length > 0;
  } catch {
    return false;
  }
}

// ============================================================
// Graceful shutdown
// ============================================================

export function closeDatabase(): void {
  logger.info("Closing database connection...");
  saveDatabase();
  if (db) {
    db.close();
  }
  logger.info("Database connection closed.");
}
