// ============================================================
// TASK-CLF-001: EmailService
// Abstract interface for email delivery + Console implementation.
// Uses structured logger (Logger) instead of console.log.
// Source: ARCH §5.2, §8 (NFR-P001)
// ============================================================

import { Logger } from "./logger";

/**
 * Abstract interface for sending password reset emails.
 *
 * Implementations:
 * - ConsoleEmailService: Logs to structured logger (development/testing).
 * - SmtpEmailService: Sends via SMTP (future production).
 * - SendGridEmailService: Sends via SendGrid API (future production).
 */
export interface EmailService {
  /**
   * Send a password reset email.
   *
   * @param email The recipient email address.
   * @param token The reset token (to be embedded in the reset URL).
   */
  sendResetEmail(email: string, token: string): Promise<void>;
}

/**
 * Console-based email service for development and testing.
 *
 * Logs the reset link via the structured logger instead of sending an actual email.
 * This enables end-to-end testing without an external email provider.
 *
 * ## Production Note:
 * Replace this implementation with a real email service before deploying.
 * The EmailService interface ensures no route handler changes are needed.
 */
export class ConsoleEmailService implements EmailService {
  private logger: Logger;

  constructor(logger?: Logger) {
    this.logger = logger ?? new Logger("email-service");
  }

  /**
   * Log the password reset link via the structured logger.
   *
   * The reset URL follows the format:
   * `http://localhost:3000/reset-password?token={token}`
   *
   * In production, this would be the actual application URL.
   */
  async sendResetEmail(email: string, token: string): Promise<void> {
    const resetUrl = `http://localhost:3000/reset-password?token=${token}`;

    this.logger.info("Password reset email", {
      operation: "email.sendResetEmail",
      message: `Password reset email sent to ${email}. Token: ${token.substring(0, 8)}... Reset URL: ${resetUrl}`,
    });
  }
}

/** Default email service instance (console for development). */
export const emailService: EmailService = new ConsoleEmailService();
