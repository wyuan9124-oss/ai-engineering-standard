// ============================================================
// TASK-002: Configuration System
// Loads and validates all externalized settings.
// Fails fast on startup if required config is missing or invalid.
// Source: ARCH-001 §12
// ============================================================

import dotenv from "dotenv";
import path from "path";

// Load .env from project root (backend/)
dotenv.config({ path: path.resolve(__dirname, "..", ".env") });

/**
 * Reads an environment variable as a string.
 * Throws if the key is missing and no default is provided.
 */
function requireString(key: string, defaultValue?: string): string {
  const value = process.env[key];
  if (value !== undefined && value !== "") {
    return value;
  }
  if (defaultValue !== undefined) {
    return defaultValue;
  }
  throw new Error(
    `[CONFIG] Missing required configuration: ${key}. ` +
      `Set it in the environment or .env file.`
  );
}

/**
 * Reads an environment variable as an integer.
 * Throws if the value is not a valid positive integer.
 */
function requireInt(key: string, defaultValue?: number): number {
  const raw = process.env[key];
  if (raw === undefined || raw === "") {
    if (defaultValue !== undefined) {
      return defaultValue;
    }
    throw new Error(
      `[CONFIG] Missing required configuration: ${key}. ` +
        `Set it in the environment or .env file.`
    );
  }
  const parsed = parseInt(raw, 10);
  if (isNaN(parsed) || parsed < 0) {
    throw new Error(
      `[CONFIG] Invalid value for ${key}: "${raw}". ` +
        `Expected a non-negative integer.`
    );
  }
  return parsed;
}

/**
 * Reads an environment variable as a boolean.
 * Accepts: "true", "1", "false", "0" (case-insensitive).
 */
function requireBool(key: string, defaultValue?: boolean): boolean {
  const raw = process.env[key];
  if (raw === undefined || raw === "") {
    if (defaultValue !== undefined) {
      return defaultValue;
    }
    throw new Error(
      `[CONFIG] Missing required configuration: ${key}. ` +
        `Set it in the environment or .env file.`
    );
  }
  const lower = raw.toLowerCase();
  if (lower === "true" || lower === "1") return true;
  if (lower === "false" || lower === "0") return false;
  throw new Error(
    `[CONFIG] Invalid boolean for ${key}: "${raw}". ` +
      `Expected "true", "false", "1", or "0".`
  );
}

// ============================================================
// Configuration singleton — validated at import time (fail-fast)
// ============================================================

export const config = {
  /** Server port. Default: 3000 */
  port: requireInt("PORT", 3000),

  /** Node environment. Default: "development" */
  nodeEnv: requireString("NODE_ENV", "development"),

  /** Path to the SQLite database file. */
  dbPath: requireString("DB_PATH", "./data/auth.db"),

  /** Session idle timeout in minutes. */
  session: {
    idleTimeoutMinutes: requireInt("SESSION_IDLE_TIMEOUT_MINUTES", 30),
    absoluteTimeoutHours: requireInt("SESSION_ABSOLUTE_TIMEOUT_HOURS", 8),
  },

  /** bcrypt cost factor. Must be benchmarked on target hardware. */
  bcryptCostFactor: requireInt("BCRYPT_COST_FACTOR", 12),

  /** Rate limiting thresholds. */
  rateLimit: {
    perIpPerMin: requireInt("LOGIN_RATE_LIMIT_PER_IP_PER_MIN", 10),
    perEmailPerMin: requireInt("LOGIN_RATE_LIMIT_PER_EMAIL_PER_MIN", 5),
  },

  /** Routing URLs. */
  landingPageUrl: requireString("LANDING_PAGE_URL", "/dashboard"),
  loginPageUrl: requireString("LOGIN_PAGE_URL", "/login"),

  /** Session cookie settings. */
  cookie: {
    domain: requireString("SESSION_COOKIE_DOMAIN", ""),
    secure: requireBool("SESSION_COOKIE_SECURE", true),
  },

  /** Logging level. */
  logLevel: requireString("LOG_LEVEL", "info"),
} as const;

// ============================================================
// Derived values (computed once)
// ============================================================

/** Session idle timeout in milliseconds. */
export const SESSION_IDLE_TIMEOUT_MS =
  config.session.idleTimeoutMinutes * 60 * 1000;

/** Session absolute timeout in milliseconds. */
export const SESSION_ABSOLUTE_TIMEOUT_MS =
  config.session.absoluteTimeoutHours * 60 * 60 * 1000;

/** Whether the server is running in production mode. */
export const IS_PRODUCTION = config.nodeEnv === "production";

/** Whether the server is running in development mode. */
export const IS_DEVELOPMENT =
  config.nodeEnv === "development" || config.nodeEnv === "dev";

// Log loaded configuration (redact sensitive values if any)
if (IS_DEVELOPMENT) {
  console.log("[CONFIG] Configuration loaded successfully:");
  console.log(`  PORT=${config.port}`);
  console.log(`  NODE_ENV=${config.nodeEnv}`);
  console.log(`  DB_PATH=${config.dbPath}`);
  console.log(`  SESSION_IDLE_TIMEOUT_MINUTES=${config.session.idleTimeoutMinutes}`);
  console.log(`  SESSION_ABSOLUTE_TIMEOUT_HOURS=${config.session.absoluteTimeoutHours}`);
  console.log(`  BCRYPT_COST_FACTOR=${config.bcryptCostFactor}`);
  console.log(`  LOGIN_RATE_LIMIT_PER_IP_PER_MIN=${config.rateLimit.perIpPerMin}`);
  console.log(`  LOGIN_RATE_LIMIT_PER_EMAIL_PER_MIN=${config.rateLimit.perEmailPerMin}`);
  console.log(`  SESSION_COOKIE_SECURE=${config.cookie.secure}`);
  console.log(`  LOG_LEVEL=${config.logLevel}`);
}
