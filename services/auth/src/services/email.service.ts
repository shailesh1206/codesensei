export class EmailService {
    async sendVerificationEmail(email: string, token: string): Promise<void> {
        // In production, use AWS SES or Nodemailer
        console.log(`[EmailService] Sending verification email to ${email} with token: ${token}`);
    }

    async sendPasswordResetEmail(email: string, token: string): Promise<void> {
        console.log(`[EmailService] Sending password reset email to ${email} with token: ${token}`);
    }

    async sendWelcomeEmail(email: string, name: string): Promise<void> {
        console.log(`[EmailService] Sending welcome email to ${name} <${email}>`);
    }
}

export const emailService = new EmailService();
