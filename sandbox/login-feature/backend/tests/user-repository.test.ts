// ============================================================
// TASK-004 Tests: UserRepository
// AC-004-1 through AC-004-5
// Uses sql.js in-memory database.
// ============================================================

import { describe, it, expect, beforeAll, vi } from "vitest";
import initSqlJs from "sql.js";

// Create in-memory database and seed test data
let testDb: import("sql.js").Database;

beforeAll(async () => {
  const SQL = await initSqlJs();
  testDb = new SQL.Database();

  testDb.run(`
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

  // Seed test data
  testDb.run(
    "INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)",
    ["id-001", "admin@test.local", "$2a$04$dummyhash1111111111111111111111111111111111111111111"]
  );

  testDb.run(
    "INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)",
    ["id-002", "User@Example.COM", "$2a$04$dummyhash2222222222222222222222222222222222222222222"]
  );

  // Mock the db module to return our test database
  vi.mock("../src/db", () => ({
    getDatabase: () => testDb,
    initDatabase: vi.fn(),
    runMigration: vi.fn(),
    runSeed: vi.fn(),
    checkDatabaseHealth: vi.fn().mockReturnValue(true),
    closeDatabase: vi.fn(),
    saveDatabase: vi.fn(),
  }));
});

// Now import — it will use the mocked getDatabase()
import { findByEmail } from "../src/user-repository";

describe("UserRepository", () => {
  describe("findByEmail", () => {
    it("AC-004-1: should find a user by exact email", async () => {
      const user = await findByEmail("admin@test.local");
      expect(user).not.toBeNull();
      expect(user!.id).toBe("id-001");
      expect(user!.email).toBe("admin@test.local");
    });

    it("AC-004-2: should find a user with case-insensitive lookup", async () => {
      // Stored as "User@Example.COM", query with lowercase
      const user = await findByEmail("user@example.com");
      expect(user).not.toBeNull();
      expect(user!.id).toBe("id-002");
    });

    it("AC-004-2: should match differently-cased email", async () => {
      // Stored as "admin@test.local", query with mixed case
      const user = await findByEmail("Admin@Test.Local");
      expect(user).not.toBeNull();
      expect(user!.id).toBe("id-001");
    });

    it("AC-004-3: should trim whitespace from email", async () => {
      const user = await findByEmail("  admin@test.local  ");
      expect(user).not.toBeNull();
      expect(user!.id).toBe("id-001");
    });

    it("AC-004-4: should return null for unknown email", async () => {
      const user = await findByEmail("unknown@test.local");
      expect(user).toBeNull();
    });

    it("should return null for empty string email", async () => {
      const user = await findByEmail("");
      expect(user).toBeNull();
    });

    it("should return null for whitespace-only email", async () => {
      const user = await findByEmail("   ");
      expect(user).toBeNull();
    });
  });
});
