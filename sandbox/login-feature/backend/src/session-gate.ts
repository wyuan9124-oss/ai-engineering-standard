// ============================================================
// TASK-009: SessionGate Middleware
// Protects authenticated routes. Reads the session cookie,
// validates via SessionManager, attaches user context on success,
// redirects or returns 401 on failure.
// Source: ARCH-001 §4.2, §6.2, §7.3
// ============================================================

import type { Request, Response, NextFunction } from "express";
import { validateSession } from "./session-manager";
import { config } from "./config";

/** Name of the session cookie. */
const SESSION_COOKIE_NAME = "sid";

/**
 * Extract the session token from the request cookies.
 */
function extractToken(req: Request): string | null {
  // Express cookie-parser populates req.cookies
  const token = req.cookies?.[SESSION_COOKIE_NAME];
  if (token && typeof token === "string" && token.length > 0) {
    return token;
  }
  return null;
}

/**
 * Determine whether the request expects a JSON response (API)
 * or an HTML page (redirect).
 */
function isApiRequest(req: Request): boolean {
  return (
    req.path.startsWith("/api/") ||
    req.headers.accept?.includes("application/json") ||
    req.xhr
  );
}

/**
 * SessionGate middleware.
 *
 * Behavior:
 * - Protected route + valid session → attaches `req.user`, calls next().
 * - Protected route + no/invalid/expired session:
 *   - API requests → 401 JSON `{ error: "Authentication required." }`
 *   - Page requests → 302 redirect to `/login?reason=expired`
 *
 * Apply this middleware to all protected route groups.
 * Do NOT apply to: /login, /api/auth/login, /api/auth/session.
 */
export async function sessionGate(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const token = extractToken(req);

  if (!token) {
    if (isApiRequest(req)) {
      res.status(401).json({ error: "Authentication required." });
    } else {
      res.redirect(config.loginPageUrl);
    }
    return;
  }

  const session = await validateSession(token);

  if (!session) {
    // Clear the invalid/expired cookie
    res.clearCookie(SESSION_COOKIE_NAME, {
      path: "/",
      httpOnly: true,
      secure: config.cookie.secure,
      sameSite: "lax",
    });

    if (isApiRequest(req)) {
      res.status(401).json({ error: "Authentication required." });
    } else {
      res.redirect(`${config.loginPageUrl}?reason=expired`);
    }
    return;
  }

  // Attach user context to the request
  req.user = {
    id: session.data.userId,
    email: session.data.email,
  };

  next();
}
