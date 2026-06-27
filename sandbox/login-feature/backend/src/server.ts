// ============================================================
// Server Entry Point
// Runs migration, seeds test data, and starts the HTTP server.
// Source: TASK-012 (Integration)
// ============================================================

import app from "./app";
import { config, IS_DEVELOPMENT } from "./config";
import {
  initDatabase,
  runMigration,
  runSeed,
  checkDatabaseHealth,
  closeDatabase,
} from "./db";
import { hashPassword } from "./password-hasher";
import logger from "./logger";

// ============================================================
// Bootstrap
// ============================================================

async function bootstrap(): Promise<void> {
  logger.info("============================================");
  logger.info("  User Login Feature — Backend Server");
  logger.info(`  Environment: ${config.nodeEnv}`);
  logger.info(`  Version: 0.1.0`);
  logger.info("============================================");

  // ----- 1. Initialize database -----
  logger.info("[BOOT] Initializing database...");
  await initDatabase();
  logger.info("[BOOT] Database initialized.");

  // ----- 2. Run database migration -----
  logger.info("[BOOT] Running database migration...");
  runMigration();
  logger.info("[BOOT] Migration complete.");

  // ----- 3. Seed test accounts (development only) -----
  if (IS_DEVELOPMENT) {
    logger.info("[BOOT] Seeding test accounts...");
    await runSeed(hashPassword);
    logger.info("[BOOT] Seed complete.");
  }

  // ----- 4. Verify database health -----
  const dbHealthy = checkDatabaseHealth();
  if (!dbHealthy) {
    logger.error(
      "[BOOT] Database health check FAILED — 'users' table not found."
    );
    process.exit(1);
  }
  logger.info("[BOOT] Database health check passed.");

  // ----- 5. Start HTTP server -----
  const server = app.listen(config.port, () => {
    logger.info(
      `[BOOT] Server listening on http://localhost:${config.port}`
    );
    logger.info(
      `[BOOT] Login endpoint: POST http://localhost:${config.port}/api/auth/login`
    );
    logger.info(
      `[BOOT] Session check:  GET  http://localhost:${config.port}/api/auth/session`
    );
    logger.info(
      `[BOOT] Health check:   GET  http://localhost:${config.port}/api/health`
    );
    logger.info("[BOOT] Ready to accept requests.");
  });

  // ----- 6. Graceful shutdown -----
  const shutdown = async (signal: string) => {
    logger.info(
      `[SHUTDOWN] Received ${signal}. Shutting down gracefully...`
    );
    server.close(() => {
      logger.info("[SHUTDOWN] HTTP server closed.");
    });
    closeDatabase();
    process.exit(0);
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));

  // Unhandled rejection handler (fail fast)
  process.on("unhandledRejection", (reason) => {
    logger.error({ err: reason }, "Unhandled promise rejection");
    process.exit(1);
  });
}

// ============================================================
// Start
// ============================================================

bootstrap().catch((err) => {
  logger.error({ err }, "Fatal bootstrap error");
  process.exit(1);
});
