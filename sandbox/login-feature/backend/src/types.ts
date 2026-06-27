// ============================================================
// Shared type definitions for the User Login feature.
// Source: ARCH-001 §4.2, §6.2, §8.1
// ============================================================

/** A user entity as stored in the database. */
export interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

/** Public user profile — safe to return in API responses. */
export interface UserProfile {
  id: string;
  email: string;
}

/** Session payload stored server-side. */
export interface SessionData {
  userId: string;
  email: string;
  createdAt: number; // epoch ms
  lastAccessedAt: number; // epoch ms
}

/** A validated, active session. */
export interface Session {
  token: string;
  data: SessionData;
}

/** Result of credential verification. */
export type AuthResult =
  | { success: true; user: UserProfile }
  | { success: false; reason: "invalid_credentials" };

/** Login request body. */
export interface LoginRequest {
  email: string;
  password: string;
}

/** Validation error for a single field. */
export interface ValidationError {
  field: "email" | "password";
  message: string;
}

/** Standard JSON error response. */
export interface ErrorResponse {
  error: string;
}

/** Standard JSON success response for login. */
export interface LoginSuccessResponse {
  success: true;
  user: UserProfile;
}

/** Standard JSON response for session check. */
export interface SessionResponse {
  authenticated: boolean;
  user?: UserProfile;
}

/** Log event types for structured logging. */
export type AuthLogEvent =
  | "login_success"
  | "login_failure"
  | "logout"
  | "session_expired"
  | "rate_limit_triggered";

/** Express extensions — attached by SessionGate middleware. */
declare global {
  namespace Express {
    interface Request {
      user?: UserProfile;
    }
  }
}
