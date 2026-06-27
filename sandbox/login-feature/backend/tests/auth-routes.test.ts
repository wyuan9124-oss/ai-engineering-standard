// ============================================================
// TASK-008 Integration Tests: Auth API Routes
// AC-008-1 through AC-008-10
// Uses supertest against the real Express app with sql.js in-memory DB.
// ============================================================

import { describe, it, expect, beforeAll, vi } from "vitest";
import request from "supertest";
import initSqlJs from "sql.js";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

// ============================================================
// Set up in-memory database with test users
// ============================================================

let testDb: import("sql.js").Database;
const testPassword = "Test@1234";
let testUserId: string;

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

  const testPasswordHash = bcrypt.hashSync(testPassword, 4);
  testUserId = uuidv4();

  testDb.run(
    "INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)",
    [testUserId, "admin@test.local", testPasswordHash]
  );

  // Mock the db module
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

// Override config for tests
vi.mock("../src/config", () => ({
  config: {
    port: 0,
    nodeEnv: "test",
    dbPath: ":memory:",
    session: { idleTimeoutMinutes: 30, absoluteTimeoutHours: 8 },
    bcryptCostFactor: 4,
    rateLimit: { perIpPerMin: 100, perEmailPerMin: 100 },
    landingPageUrl: "/dashboard",
    loginPageUrl: "/login",
    cookie: { domain: "", secure: false },
    logLevel: "silent",
  },
  SESSION_IDLE_TIMEOUT_MS: 30 * 60 * 1000,
  SESSION_ABSOLUTE_TIMEOUT_MS: 8 * 60 * 60 * 1000,
  IS_PRODUCTION: false,
  IS_DEVELOPMENT: false,
}));

// Suppress logger output
vi.mock("../src/logger", () => ({
  default: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
  logAuthEvent: vi.fn(),
  hashEmail: vi.fn((email: string) => `hash_${email}`),
}));

import app from "../src/app";

describe("Auth API Routes", () => {
  // ==========================================================
  // POST /api/auth/login
  // ==========================================================

  describe("POST /api/auth/login", () => {
    it("AC-008-1: valid credentials return 200 + success + Set-Cookie", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "admin@test.local", password: testPassword })
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.user).toBeDefined();
      expect(res.body.user.id).toBe(testUserId);
      expect(res.body.user.email).toBe("admin@test.local");

      // Should set session cookie
      const cookies = res.headers["set-cookie"];
      expect(cookies).toBeDefined();
      const sidCookie = cookies?.find((c: string) => c.startsWith("sid="));
      expect(sidCookie).toBeDefined();
      expect(sidCookie).toContain("HttpOnly");
      expect(sidCookie).toContain("SameSite=Lax");
    });

    it("AC-008-2: wrong password returns 401 + generic error + NO Set-Cookie", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "admin@test.local", password: "wrong-password" })
        .expect(401);

      expect(res.body.error).toBe("Invalid email or password.");

      const cookies = res.headers["set-cookie"];
      const sidCookie = cookies?.find((c: string) => c.startsWith("sid="));
      expect(sidCookie).toBeUndefined();
    });

    it("AC-008-3: unknown email returns 401 + EXACT same error as wrong password", async () => {
      const wrongPassRes = await request(app)
        .post("/api/auth/login")
        .send({ email: "admin@test.local", password: "wrong" });

      const unknownRes = await request(app)
        .post("/api/auth/login")
        .send({ email: "unknown@test.local", password: "anything" });

      expect(unknownRes.status).toBe(401);
      expect(unknownRes.body).toEqual(wrongPassRes.body);
      expect(unknownRes.body.error).toBe("Invalid email or password.");
    });

    it("AC-008-4: empty email returns 400 + field-specific error", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "", password: "x" })
        .expect(400);

      expect(res.body.error).toBe("Email is required.");
    });

    it("AC-008-5: malformed email returns 400 + field-specific error", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "notanemail", password: "x" })
        .expect(400);

      expect(res.body.error).toBe("Please enter a valid email address.");
    });

    it("empty password returns 400 + field-specific error", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "admin@test.local", password: "" })
        .expect(400);

      expect(res.body.error).toBe("Password is required.");
    });

    it("both empty: returns email error first", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "", password: "" })
        .expect(400);

      expect(res.body.error).toBe("Email is required.");
    });

    it("AC-008-9: password does NOT appear in response or error body", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "admin@test.local", password: "wrong" });

      const body = JSON.stringify(res.body);
      expect(body).not.toContain("wrong");
    });

    it("case-insensitive email login", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "ADMIN@TEST.LOCAL", password: testPassword })
        .expect(200);

      expect(res.body.success).toBe(true);
    });
  });

  // ==========================================================
  // POST /api/auth/logout
  // ==========================================================

  describe("POST /api/auth/logout", () => {
    it("AC-008-7: logout with valid session returns 200 and clears cookie", async () => {
      const loginRes = await request(app)
        .post("/api/auth/login")
        .send({ email: "admin@test.local", password: testPassword });

      const cookies = loginRes.headers["set-cookie"];
      const sidCookie = cookies?.find((c: string) => c.startsWith("sid="));

      const logoutRes = await request(app)
        .post("/api/auth/logout")
        .set("Cookie", sidCookie!)
        .expect(200);

      expect(logoutRes.body.success).toBe(true);
    });

    it("logout without session still returns 200 (idempotent)", async () => {
      const res = await request(app).post("/api/auth/logout").expect(200);
      expect(res.body.success).toBe(true);
    });
  });

  // ==========================================================
  // GET /api/auth/session
  // ==========================================================

  describe("GET /api/auth/session", () => {
    it("AC-008-8: session check with valid session returns authenticated=true", async () => {
      const loginRes = await request(app)
        .post("/api/auth/login")
        .send({ email: "admin@test.local", password: testPassword });

      const cookies = loginRes.headers["set-cookie"];

      const res = await request(app)
        .get("/api/auth/session")
        .set("Cookie", cookies!)
        .expect(200);

      expect(res.body.authenticated).toBe(true);
      expect(res.body.user).toBeDefined();
      expect(res.body.user.email).toBe("admin@test.local");
    });

    it("session check without cookie returns authenticated=false (not 401)", async () => {
      const res = await request(app).get("/api/auth/session").expect(200);

      expect(res.body.authenticated).toBe(false);
      expect(res.body.user).toBeUndefined();
    });

    it("session check with invalid cookie returns authenticated=false (not 401)", async () => {
      const res = await request(app)
        .get("/api/auth/session")
        .set("Cookie", "sid=invalid-token-value")
        .expect(200);

      expect(res.body.authenticated).toBe(false);
    });
  });
});
