// ============================================================
// Express Application Setup
// Middleware, routes, and error handling.
// Source: ARCH-001 §6, §7, §8
// ============================================================

import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./auth-routes";
import { config, IS_PRODUCTION } from "./config";
import logger from "./logger";

const app = express();

// ============================================================
// Global middleware
// ============================================================

// Trust proxy — required for accurate IP detection behind a reverse
// proxy (nginx, load balancer). Enable only in production.
if (IS_PRODUCTION) {
  app.set("trust proxy", 1);
}

// Parse JSON request bodies
app.use(express.json({ limit: "16kb" }));

// Parse cookies (needed for session cookie extraction)
app.use(cookieParser());

// Request logging (minimal — auth events are logged separately)
app.use((req, _res, next) => {
  if (req.path.startsWith("/api/")) {
    logger.debug({ method: req.method, path: req.path, ip: req.ip }, "API request");
  }
  next();
});

// ============================================================
// Routes
// ============================================================

// Auth routes (public — login, logout, session check)
app.use(authRoutes);

// Health check (public)
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ============================================================
// 404 handler
// ============================================================

app.use((_req, res) => {
  res.status(404).json({ error: "Not found." });
});

// ============================================================
// Global error handler
// ============================================================

app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    logger.error({ err }, "Unhandled error");

    res.status(500).json({
      error: "Service unavailable. Please try again later.",
    });
  }
);

export default app;
