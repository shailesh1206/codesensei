import bcrypt from 'bcryptjs';
import { authenticator } from 'otplib';
import qrcode from 'qrcode';
import prisma from '../config/prisma';
import { tokenService } from './token.service';
import { emailService } from './email.service';
import { SignupDto, LoginDto } from '../types/auth';

export class AuthService {
    async register(data: SignupDto) {
        const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
        if (existingUser) {
            throw new Error('User already exists');
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(data.password, salt);

        // Transaction to create user and assign role
        const user = await prisma.$transaction(async (tx) => {
            // Ensure 'student' role exists
            let role = await tx.role.findUnique({ where: { name: 'student' } });
            if (!role) {
                role = await tx.role.create({ data: { name: 'student', description: 'Default role' } });
            }

            const newUser = await tx.user.create({
                data: {
                    email: data.email,
                    password_hash: passwordHash,
                    full_name: data.full_name,
                    is_verified: false,
                },
            });

            await tx.userRole.create({
                data: {
                    user_id: newUser.id,
                    role_id: role.id,
                },
            });

            return newUser;
        });

        // Send verification email (async, don't block)
        const verificationToken = tokenService.generateAccessToken({ id: user.id, type: 'verification' });
        emailService.sendVerificationEmail(user.email, verificationToken).catch(console.error);

        const { user: tokenUser, ...tokens } = await this.generateTokens(user.id);
        return { user, ...tokens };
    }

    async login(data: LoginDto) {
        const user = await prisma.user.findUnique({ where: { email: data.email } });
        if (!user || !user.password_hash) {
            throw new Error('Invalid credentials');
        }

        const isMatch = await bcrypt.compare(data.password, user.password_hash);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }

        if (user.two_factor_enabled) {
            return {
                mfaRequired: true,
                userId: user.id
            };
        }

        // Update last login
        await prisma.user.update({
            where: { id: user.id },
            data: { last_login: new Date() },
        });

        return this.generateTokens(user.id);
    }

    async loginWithOAuth(data: {
        email: string;
        full_name: string;
        provider: 'google' | 'github';
        provider_id: string;
        picture?: string;
    }) {
        // 1. Check if user exists by email
        let user = await prisma.user.findUnique({
            where: { email: data.email },
            include: { oauth_accounts: true }
        });

        if (!user) {
            // Create user if not exists
            user = await prisma.user.create({
                data: {
                    email: data.email,
                    full_name: data.full_name,
                    is_verified: true, // OAuth emails are verified
                    // password_hash is null
                },
                include: { oauth_accounts: true }
            });
        }

        // 2. Check if OAuth account linked
        const existingOAuth = user.oauth_accounts.find(
            acc => acc.provider === data.provider && acc.provider_id === data.provider_id
        );

        if (!existingOAuth) {
            // Link new OAuth account
            await prisma.oAuthAccount.create({
                data: {
                    user_id: user.id,
                    provider: data.provider,
                    provider_id: data.provider_id,
                    // valid tokens would be stored here if we wanted to keep them
                }
            });
        }

        // 3. Generate tokens
        return this.generateTokens(user.id);
    }

    async refreshToken(token: string) {
        const crypto = require('crypto');
        const hash = crypto.createHash('sha256').update(token).digest('hex');

        const savedToken = await prisma.refreshToken.findUnique({
            where: { token_hash: hash },
            include: { user: true }
        });

        if (!savedToken || savedToken.is_revoked || new Date() > savedToken.expires_at) {
            throw new Error('Invalid refresh token');
        }

        // Revoke old token
        await prisma.refreshToken.update({
            where: { id: savedToken.id },
            data: { is_revoked: true }
        });

        // Generate new pair
        return this.generateTokens(savedToken.user_id);
    }

    async logout(refreshToken: string) {
        const crypto = require('crypto');
        const hash = crypto.createHash('sha256').update(refreshToken).digest('hex');

        await prisma.refreshToken.update({
            where: { token_hash: hash },
            data: { is_revoked: true }
        }).catch(() => {/* ignore if not found */ });
    }

    async setupMFA(userId: string) {
        const secret = authenticator.generateSecret();
        const user = await prisma.user.findUnique({ where: { id: userId } });

        if (!user) throw new Error('User not found');

        const otpauth = authenticator.keyuri(user.email, 'CodeSensei', secret);
        const qrCodeUrl = await qrcode.toDataURL(otpauth);

        // Store secret. MFA is not enabled until verifyMFASetup is called.
        // Using MFASecret model from schema
        await prisma.mFASecret.upsert({
            where: { user_id: userId },
            update: { secret, backup_codes: [] },
            create: { user_id: userId, secret, backup_codes: [] }
        });

        return { secret, qrCodeUrl };
    }

    async verifyMFASetup(userId: string, token: string) {
        const mfaData = await prisma.mFASecret.findUnique({ where: { user_id: userId } });
        if (!mfaData) throw new Error('MFA setup not initiated');

        const isValid = authenticator.verify({ token, secret: mfaData.secret });
        if (!isValid) throw new Error('Invalid OTP');

        // Enable MFA for user
        await prisma.user.update({
            where: { id: userId },
            data: { two_factor_enabled: true }
        });

        return { message: 'MFA enabled successfully' };
    }

    async verifyMFALogin(userId: string, token: string) {
        const user = await prisma.user.findUnique({ where: { id: userId }, include: { mfa_secret: true } });

        if (!user || !user.two_factor_enabled || !user.mfa_secret) {
            throw new Error('MFA not enabled or configured');
        }

        const isValid = authenticator.verify({ token, secret: user.mfa_secret.secret });
        if (!isValid) throw new Error('Invalid OTP');

        // Generate tokens
        return this.generateTokens(userId);
    }

    private async generateTokens(userId: string) {
        const accessToken = tokenService.generateAccessToken({ id: userId });
        const refreshTokenObj = tokenService.generateRefreshToken();

        // Save refresh token
        await prisma.refreshToken.create({
            data: {
                token_hash: refreshTokenObj.hash,
                user_id: userId,
                expires_at: refreshTokenObj.expiresAt,
            },
        });

        return {
            accessToken,
            refreshToken: refreshTokenObj.token,
            user: { id: userId } // minimal user info
        };
    }
}

export const authService = new AuthService();
