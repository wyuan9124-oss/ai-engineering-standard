// ============================================================
// TASK-009 Tests: SessionGate Middleware
// AC-009-1 through AC-009-6
// ============================================================

import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import express from "express";
import cookieParser from "cookie-parser";

// Use vi.hoisted for mocks referenced in vi.mock factories
const mockValidateSession = vi.hoisted(() => vi.fn());

vi.mock("../src/session-manager", () => ({
  validateSession: mockValidateSession,
  destroySession: vi.fn(),
  createSession: vi.fn(),
}));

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

vi.mock("../src/logger", () => ({
  default: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() },
  logAuthEvent: vi.fn(),
  hashEmail: vi.fn((email: string) => `hash_${email}`),
}));

import { sessionGate } from "../src/session-gate";

function createTestApp() {
  const app = express();
  app.use(express.json());
  app.use(cookieParser());

  app.get("/login", (_req, res) => res.json({ page: "login" }));

  app.post("/api/auth/login", (_req, res) => res.json({ success: true }));

  app.get("/dashboard", sessionGate, (req, res) =>
    res.json({ page: "dashboard", user: req.user })
  );

  app.get("/api/users/me", sessionGate, (req, res) =>
    res.json({ user: req.user })
  );

  return app;
}

describe("SessionGate Middleware", () => {
  let app: express.Application;

  beforeEach(() => {
    vi.clearAllMocks();
    app = createTestApp();
  });

  describe("AC-009-1: unauthenticated page requests redirect", () => {
    it("should redirect to /login when no session cookie", async () => {
      const res = await request(app).get("/dashboard");
      expect(res.status).toBe(302);
      expect(res.headers.location).toBe("/login");
    });

    it("should redirect when session is invalid", async () => {
      mockValidateSession.mockResolvedValue(null);
      const res = await request(app)
        .get("/dashboard")
        .set("Cookie", "sid=invalid");
      expect(res.status).toBe(302);
    });
  });

  describe("AC-009-2: unauthenticated API requests return 401 JSON", () => {
    it("should return 401 JSON for API routes without session", async () => {
      const res = await request(app).get("/api/users/me");
      expect(res.status).toBe(401);
      expect(res.body.error).toBe("Authentication required.");
    });
  });

  describe("AC-009-3: authenticated requests pass through", () => {
    it("should call next() and attach user for valid sessions", async () => {
      mockValidateSession.mockResolvedValue({
        token: "valid",
        data: {
          userId: "usr-123",
          email: "test@example.com",
          createdAt: Date.now(),
          lastAccessedAt: Date.now(),
        },
      });

      const res = await request(app)
        .get("/dashboard")
        .set("Cookie", "sid=valid");

      expect(res.status).toBe(200);
      expect(res.body.user).toEqual({ id: "usr-123", email: "test@example.com" });
    });
  });

  describe("AC-009-4: expired session redirects with ?reason=expired", () => {
    it("should redirect with reason=expired", async () => {
      mockValidateSession.mockResolvedValue(null);
      const res = await request(app)
        .get("/dashboard")
        .set("Cookie", "sid=expired");
      expect(res.status).toBe(302);
      expect(res.headers.location).toBe("/login?reason=expired");
    });
  });

  describe("AC-009-5/6: public routes not blocked", () => {
    it("should serve /login without session", async () => {
      const res = await request(app).get("/login");
      expect(res.status).toBe(200);
    });

    it("should serve /api/auth/login without session", async () => {
      const res = await request(app)
        .post("/api/auth/login")
        .send({ email: "t@t.com", password: "x" });
      expect(res.status).toBe(200);
    });
  });
});
