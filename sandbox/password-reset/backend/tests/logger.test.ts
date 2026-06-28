// ============================================================
// TASK-CLF-001: Logger Unit Tests
// Source: TASK-CLF-001 Acceptance Criteria
// ============================================================

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { Logger } from "../src/logger";

describe("Logger", () => {
  let logOutput: string[];
  const originalWrite = process.stdout.write;

  beforeEach(() => {
    logOutput = [];
    // Capture stdout writes for testing
    process.stdout.write = (chunk: any) => {
      logOutput.push(chunk.toString());
      return true;
    };
  });

  afterEach(() => {
    process.stdout.write = originalWrite;
  });

  // AC-001: JSON format with required fields
  it("should output JSON format with timestamp, level, message, and correlationId", () => {
    const logger = new Logger("test-correlation-id");
    logger.info("Test message");

    expect(logOutput.length).toBe(1);
    const entry = JSON.parse(logOutput[0]);
    expect(entry).toHaveProperty("timestamp");
    expect(entry).toHaveProperty("level", "INFO");
    expect(entry).toHaveProperty("message", "Test message");
    expect(entry).toHaveProperty("correlationId", "test-correlation-id");
  });

  // AC-003: Error field on error logs
  it("should include error field when logging errors", () => {
    const logger = new Logger("test-correlation-id");
    const error = new Error("Something failed");
    logger.error("Operation failed", error);

    expect(logOutput.length).toBe(1);
    const entry = JSON.parse(logOutput[0]);
    expect(entry.level).toBe("ERROR");
    expect(entry.error).toBeDefined();
    expect(entry.error.type).toBe("Error");
    expect(entry.error.message).toBe("Something failed");
  });

  it("should support all log levels", () => {
    const logger = new Logger("test-correlation-id");
    logger.info("Info message");
    logger.warn("Warn message");
    logger.error("Error message");
    logger.debug("Debug message");

    expect(logOutput.length).toBe(4);
    expect(JSON.parse(logOutput[0]).level).toBe("INFO");
    expect(JSON.parse(logOutput[1]).level).toBe("WARN");
    expect(JSON.parse(logOutput[2]).level).toBe("ERROR");
    expect(JSON.parse(logOutput[3]).level).toBe("DEBUG");
  });

  it("should include operation field when provided", () => {
    const logger = new Logger("test-correlation-id");
    logger.info("Test", { operation: "test.operation" });

    const entry = JSON.parse(logOutput[0]);
    expect(entry.operation).toBe("test.operation");
  });

  it("should use crypto.randomUUID when no correlationId is provided", () => {
    const logger = new Logger();
    logger.info("Test");

    const entry = JSON.parse(logOutput[0]);
    expect(entry.correlationId).toBeDefined();
    expect(entry.correlationId.length).toBeGreaterThan(0);
  });
});

