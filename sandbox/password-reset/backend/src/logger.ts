// ============================================================
// TASK-CLF-001: Structured Logger
// Minimal structured logger for the password-reset project.
// Complies with Logging Mandate L1 (Structured Logging).
// Source: .ai/rules/logging-mandate.md
// ============================================================

/**
 * Log levels matching Logging Mandate L2.
 */
export type LogLevel = "ERROR" | "WARN" | "INFO" | "DEBUG";

/**
 * Structured log entry format.
 */
export interface LogEntry {
  timestamp: string;       // ISO 8601 with timezone
  level: LogLevel;
  message: string;
  correlationId: string;
  operation?: string;
  duration?: number;
  error?: { type: string; message: string };
}

/**
 * Structured logger for ConsoleEmailService.
 *
 * Produces JSON-formatted log output to stdout.
 * In a production environment, this would write to a logging service.
 * For this development project, stdout is sufficient.
 */
export class Logger {
  private correlationId: string;

  constructor(correlationId?: string) {
    this.correlationId = correlationId ?? crypto.randomUUID();
  }

  /** Log at INFO level. */
  info(message: string, meta?: Partial<LogEntry>): void {
    this.write("INFO", message, meta);
  }

  /** Log at WARN level. */
  warn(message: string, meta?: Partial<LogEntry>): void {
    this.write("WARN", message, meta);
  }

  /** Log at ERROR level with optional error details. */
  error(message: string, error?: Error, meta?: Partial<LogEntry>): void {
    const entry: Partial<LogEntry> = { ...meta };
    if (error) {
      entry.error = { type: error.name, message: error.message };
    }
    this.write("ERROR", message, entry);
  }

  /** Log at DEBUG level. */
  debug(message: string, meta?: Partial<LogEntry>): void {
    this.write("DEBUG", message, meta);
  }

  /**
   * Format and write a structured log entry.
   * Output is JSON to stdout. In production, this would use a logging framework.
   */
  private write(level: LogLevel, message: string, meta?: Partial<LogEntry>): void {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      correlationId: this.correlationId,
      operation: meta?.operation,
      duration: meta?.duration,
      error: meta?.error,
    };
    // Remove undefined fields for cleaner output
    const clean = Object.fromEntries(
      Object.entries(entry).filter(([_, v]) => v !== undefined)
    );
    process.stdout.write(JSON.stringify(clean) + "\n");
  }
}
