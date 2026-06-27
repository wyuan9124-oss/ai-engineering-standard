// ============================================================
// TASK-PR03: EmailService
// Abstract interface for email delivery + Console implementation.
// Enables future production implementations (SMTP, SendGrid, etc.)
// without changing the route handlers.
// Source: ARCH §5.2, §8 (NFR-P001)
// ============================================================

/**
 * Abstract interface for sending password reset emails.
 *
 * Implementations:
 * - ConsoleEmailService: Logs to console (development/testing).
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
 * Logs the reset link to the console instead of sending an actual email.
 * This enables end-to-end testing without an external email provider.
 *
 * ## Production Note:
 * Replace this implementation with a real email service before deploying.
 * The EmailService interface ensures no route handler changes are needed.
 */
export class ConsoleEmailService implements EmailService {
  /**
   * Log the password reset link to the console.
   *
   * The reset URL follows the format:
   * `http://localhost:3000/reset-password?token={token}`
   *
   * In production, this would be the actual application URL.
   */
  async sendResetEmail(email: string, token: string): Promise<void> {
    const resetUrl = `http://localhost:3000/reset-password?token=${token}`;

    console.log("=" .repeat(60));
    console.log("[EMAIL] Password Reset");
    console.log(`  To:       ${email}`);
    console.log(`  Token:    ${token}`);
    console.log(`  Reset URL: ${resetUrl}`);
    console.log(`  Expires:  60 minutes`);
    console.log("=" .repeat(60));
  }
}

/** Default email service instance (console for development). */
export const emailService: EmailService = new ConsoleEmailService();
