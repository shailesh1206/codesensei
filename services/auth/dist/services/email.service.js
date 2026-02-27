"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailService = exports.EmailService = void 0;
class EmailService {
    sendVerificationEmail(email, token) {
        return __awaiter(this, void 0, void 0, function* () {
            // In production, use AWS SES or Nodemailer
            console.log(`[EmailService] Sending verification email to ${email} with token: ${token}`);
        });
    }
    sendPasswordResetEmail(email, token) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log(`[EmailService] Sending password reset email to ${email} with token: ${token}`);
        });
    }
    sendWelcomeEmail(email, name) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log(`[EmailService] Sending welcome email to ${name} <${email}>`);
        });
    }
}
exports.EmailService = EmailService;
exports.emailService = new EmailService();
