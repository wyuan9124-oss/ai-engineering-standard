// ============================================================
// TASK-008: Auth API Routes
// REST endpoints for authentication:
// - POST /api/auth/login
// - POST /api/auth/logout
// - GET  /api/auth/session
// Source: ARCH-001 §8, PRD-001 AC-01 through AC-10
// ============================================================

import { Router, type Request, type Response } from "express";
import { verifyCredentials } from "./auth-service";
import { createSession, destroySession, validateSession } from "./session-manager";
import { loginRateLimiter } from "./rate-limiter";
import { logAuthEvent, hashEmail } from "./logger";
import { config } from "./config";
import type {
  LoginRequest,
  ValidationError,
  LoginSuccessResponse,
  ErrorResponse,
  SessionResponse,
} from "./types";

const router = Router();

// ============================================================
// Cookie settings
// ============================================================

const SESSION_COOKIE_NAME = "sid";

function setSessionCookie(res: Response, token: string): void {
  res.cookie(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: config.cookie.secure,
    sameSite: "lax",
    path: "/",
    // No maxAge on the JavaScript cookie — session expiry is enforced
    // server-side by SessionManager. The cookie lives until the browser
    // session ends or the server expires it.
  });
}

function clearSessionCookie(res: Response): void {
  res.clearCookie(SESSION_COOKIE_NAME, {
    path: "/",
    httpOnly: true,
    secure: config.cookie.secure,
    sameSite: "lax",
  });
}

// ============================================================
// Input validation
// ============================================================

/**
 * Validate the login request body.
 * Returns an array of validation errors (empty = valid).
 */
function validateLoginInput(body: unknown): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!body || typeof body !== "object") {
    return [
      { field: "email", message: "Email is required." },
      { field: "password", message: "Password is required." },
    ];
  }

  const { email, password } = body as Record<string, unknown>;

  // Email validation
  if (email === undefined || email === null || (typeof email === "string" && email.trim() === "")) {
    errors.push({ field: "email", message: "Email is required." });
  } else if (typeof email !== "string") {
    errors.push({ field: "email", message: "Please enter a valid email address." });
  } else {
    // Basic RFC 5322 subset: x@y.z
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      errors.push({ field: "email", message: "Please enter a valid email address." });
    }
  }

  // Password validation
  if (
    password === undefined ||
    password === null ||
    (typeof password === "string" && password === "")
  ) {
    errors.push({ field: "password", message: "Password is required." });
  } else if (typeof password !== "string") {
    errors.push({ field: "password", message: "Password is required." });
  }

  return errors;
}

// ============================================================
// Routes
// ============================================================

/**
 * POST /api/auth/login
 *
 * Authenticate a user with email and password.
 * On success: creates a session, sets a cookie, returns 200 + user profile.
 * On validation failure: returns 400 + field-specific error.
 * On authentication failure: returns 401 + generic error (always the same).
 * Rate-limited per IP and per email.
 */
router.post(
  "/api/auth/login",
  loginRateLimiter,
  async (req: Request, res: Response): Promise<void> => {
    // ----- 1. Server-side input validation -----
    const validationErrors = validateLoginInput(req.body);

    if (validationErrors.length > 0) {
      // Return the first validation error (one at a time, email takes priority)
      const first = validationErrors[0];
      res.status(400).json({ error: first.message } satisfies ErrorResponse);
      return;
    }

    const { email, password } = req.body as LoginRequest;
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const userAgent = req.headers["user-agent"] || "unknown";

    // ----- 2. Credential verification -----
    const result = await verifyCredentials(email, password);

    if (!result.success) {
      // Log failure — NEVER log the plaintext password
      logAuthEvent({
        event: "login_failure",
        emailHash: hashEmail(email),
        ip,
        userAgent,
      });

      // Generic error — same for "user not found" and "wrong password"
      res.status(401).json({
        error: "Invalid email or password.",
      } satisfies ErrorResponse);
      return;
    }

    // ----- 3. Success — create session -----
    const session = await createSession(result.user.id, result.user.email);

    // Set session cookie
    setSessionCookie(res, session.token);

    // Log success — NEVER log the plaintext password
    logAuthEvent({
      event: "login_success",
      emailHash: hashEmail(email),
      userId: result.user.id,
      ip,
      userAgent,
    });

    // Return success response
    res.status(200).json({
      success: true,
      user: result.user,
    } satisfies LoginSuccessResponse);
  }
);

/**
 * POST /api/auth/logout
 *
 * Terminate the current session.
 * Idempotent: returns 200 even if no session exists.
 * (Architect recommendation — not in PRD scope but architecturally necessary.)
 */
router.post(
  "/api/auth/logout",
  async (req: Request, res: Response): Promise<void> => {
    const token = req.cookies?.[SESSION_COOKIE_NAME];

    if (token) {
      await destroySession(token);
    }

    clearSessionCookie(res);
    res.status(200).json({ success: true });
  }
);

/**
 * GET /api/auth/session
 *
 * Return the current session state.
 * Used by the client to check "am I logged in?" without triggering
 * a redirect.
 * (Architect recommendation — not in PRD scope but architecturally necessary.)
 */
router.get(
  "/api/auth/session",
  async (req: Request, res: Response): Promise<void> => {
    const token = req.cookies?.[SESSION_COOKIE_NAME];

    if (!token) {
      res.status(200).json({
        authenticated: false,
      } satisfies SessionResponse);
      return;
    }

    const session = await validateSession(token);

    if (!session) {
      res.status(200).json({
        authenticated: false,
      } satisfies SessionResponse);
      return;
    }

    res.status(200).json({
      authenticated: true,
      user: {
        id: session.data.userId,
        email: session.data.email,
      },
    } satisfies SessionResponse);
  }
);

export default router;
