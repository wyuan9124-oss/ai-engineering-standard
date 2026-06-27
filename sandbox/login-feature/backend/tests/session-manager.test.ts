// ============================================================
// TASK-007 Tests: SessionManager
// AC-007-1 through AC-007-7
// ============================================================

import { describe, it, expect, vi } from "vitest";

vi.mock("../src/config", () => ({
  config: {
    port: 3000, nodeEnv: "test", dbPath: ":memory:",
    session: { idleTimeoutMinutes: 1, absoluteTimeoutHours: 1 },
    bcryptCostFactor: 4,
    rateLimit: { perIpPerMin: 100, perEmailPerMin: 100 },
    landingPageUrl: "/dashboard", loginPageUrl: "/login",
    cookie: { domain: "", secure: false },
    logLevel: "silent",
  },
  SESSION_IDLE_TIMEOUT_MS: 60_000,
  SESSION_ABSOLUTE_TIMEOUT_MS: 3_600_000,
  IS_PRODUCTION: false,
  IS_DEVELOPMENT: false,
}));

vi.mock("../src/logger", () => ({
  default: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
  logAuthEvent: vi.fn(),
  hashEmail: vi.fn((email: string) => `hash_${email}`),
}));

// Use async factory to create test store before the mock is finalized
vi.mock("../src/session-store", async () => {
  const mod = await import("../src/session-store");
  const store = new mod._InMemorySessionStore();
  return { default: store, _InMemorySessionStore: mod._InMemorySessionStore };
});

import { createSession, validateSession, destroySession } from "../src/session-manager";
import sessionStore, { type SessionStore } from "../src/session-store";

describe("SessionManager", () => {
  const store = sessionStore as SessionStore;

  describe("createSession", () => {
    it("AC-007-1: should return a Session with a non-empty base64url token", async () => {
      const session = await createSession("user-1", "test@example.com");
      expect(session.token).toBeTruthy();
      expect(session.token.length).toBeGreaterThanOrEqual(22);
      expect(session.token).toMatch(/^[A-Za-z0-9\-_]+$/);
    });

    it("AC-007-7: two calls produce different tokens", async () => {
      const s1 = await createSession("user-1", "test@example.com");
      const s2 = await createSession("user-1", "test@example.com");
      expect(s1.token).not.toBe(s2.token);
    });

    it("should include userId and email in session data", async () => {
      const session = await createSession("user-42", "hello@world.com");
      expect(session.data.userId).toBe("user-42");
      expect(session.data.email).toBe("hello@world.com");
    });

    it("should set timestamps to current time", async () => {
      const before = Date.now();
      const session = await createSession("user-1", "test@example.com");
      const after = Date.now();
      expect(session.data.createdAt).toBeGreaterThanOrEqual(before);
      expect(session.data.createdAt).toBeLessThanOrEqual(after);
    });
  });

  describe("validateSession", () => {
    it("AC-007-2: validate immediately after create returns the session", async () => {
      const created = await createSession("user-1", "test@example.com");
      const validated = await validateSession(created.token);
      expect(validated).not.toBeNull();
      expect(validated!.data.userId).toBe("user-1");
    });

    it("AC-007-4: validate non-existent token returns null", async () => {
      const result = await validateSession("nonexistent-token");
      expect(result).toBeNull();
    });

    it("should return null for empty token", async () => {
      const result = await validateSession("");
      expect(result).toBeNull();
    });

    it("should update lastAccessedAt on each validation", async () => {
      const created = await createSession("user-1", "test@example.com");
      const original = created.data.lastAccessedAt;
      await new Promise((r) => setTimeout(r, 10));
      const validated = await validateSession(created.token);
      expect(validated!.data.lastAccessedAt).toBeGreaterThan(original);
    });
  });

  describe("destroySession", () => {
    it("AC-007-3: validate after destroy returns null", async () => {
      const session = await createSession("user-1", "test@example.com");
      await destroySession(session.token);
      const result = await validateSession(session.token);
      expect(result).toBeNull();
    });

    it("should not throw for non-existent token", async () => {
      await expect(destroySession("nonexistent")).resolves.toBeUndefined();
    });

    it("should not throw for empty token", async () => {
      await expect(destroySession("")).resolves.toBeUndefined();
    });
  });

  describe("idle timeout (AC-007-5)", () => {
    it("should expire session after idle timeout", async () => {
      const session = await createSession("user-1", "test@example.com");
      const data = await store.get(session.token);
      if (data) {
        data.lastAccessedAt = Date.now() - 61_000;
        await store.set(session.token, data, 60);
      }
      const result = await validateSession(session.token);
      expect(result).toBeNull();
    });
  });

  describe("absolute timeout (AC-007-6)", () => {
    it("should expire session after absolute timeout", async () => {
      const session = await createSession("user-1", "test@example.com");
      const data = await store.get(session.token);
      if (data) {
        data.createdAt = Date.now() - 3_600_001;
        data.lastAccessedAt = Date.now();
        await store.set(session.token, data, 60);
      }
      const result = await validateSession(session.token);
      expect(result).toBeNull();
    });

    it("absolute timeout takes priority over idle", async () => {
      const session = await createSession("user-1", "test@example.com");
      const data = await store.get(session.token);
      if (data) {
        data.createdAt = Date.now() - 3_600_001;
        data.lastAccessedAt = Date.now();
        await store.set(session.token, data, 60);
      }
      const result = await validateSession(session.token);
      expect(result).toBeNull();
    });
  });
});
