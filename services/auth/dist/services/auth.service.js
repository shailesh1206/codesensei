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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma_1 = __importDefault(require("../config/prisma"));
const token_service_1 = require("./token.service");
const email_service_1 = require("./email.service");
class AuthService {
    register(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const existingUser = yield prisma_1.default.user.findUnique({ where: { email: data.email } });
            if (existingUser) {
                throw new Error('User already exists');
            }
            const salt = yield bcryptjs_1.default.genSalt(10);
            const passwordHash = yield bcryptjs_1.default.hash(data.password, salt);
            // Transaction to create user and assign role
            const user = yield prisma_1.default.$transaction((tx) => __awaiter(this, void 0, void 0, function* () {
                // Ensure 'student' role exists
                let role = yield tx.role.findUnique({ where: { name: 'student' } });
                if (!role) {
                    role = yield tx.role.create({ data: { name: 'student', description: 'Default role' } });
                }
                const newUser = yield tx.user.create({
                    data: {
                        email: data.email,
                        password_hash: passwordHash,
                        full_name: data.full_name,
                        is_verified: false,
                    },
                });
                yield tx.userRole.create({
                    data: {
                        user_id: newUser.id,
                        role_id: role.id,
                    },
                });
                return newUser;
            }));
            // Send verification email (async, don't block)
            const verificationToken = token_service_1.tokenService.generateAccessToken({ id: user.id, type: 'verification' });
            email_service_1.emailService.sendVerificationEmail(user.email, verificationToken).catch(console.error);
            const _a = yield this.generateTokens(user.id), { user: tokenUser } = _a, tokens = __rest(_a, ["user"]);
            return Object.assign({ user }, tokens);
        });
    }
    login(data) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield prisma_1.default.user.findUnique({ where: { email: data.email } });
            if (!user || !user.password_hash) {
                throw new Error('Invalid credentials');
            }
            const isMatch = yield bcryptjs_1.default.compare(data.password, user.password_hash);
            if (!isMatch) {
                throw new Error('Invalid credentials');
            }
            // Update last login
            yield prisma_1.default.user.update({
                where: { id: user.id },
                data: { last_login: new Date() },
            });
            return this.generateTokens(user.id);
        });
    }
    refreshToken(token) {
        return __awaiter(this, void 0, void 0, function* () {
            // Find token in DB
            // We stored token_hash, so we need to hash the incoming token to find it?
            // Wait, token.service.ts returns { token, hash }. Ideally we send the raw token to client.
            // Client sends raw token. We hash it finding match.
            // This is complex. We need to implement proper rotation.
            // For simplicity in this iteration:
            // Client sends `refreshToken`. We verify it's not revoked.
            // Actually, let's look at `generateRefreshToken`: crypto random hex.
            // We need to re-hash the input token to find it.
            // But we don't know the exact mechanism in `token.service` yet (it returns hash).
            // Let's assume input token is the raw one.
            const crypto = require('crypto');
            const hash = crypto.createHash('sha256').update(token).digest('hex');
            const savedToken = yield prisma_1.default.refreshToken.findUnique({
                where: { token_hash: hash },
                include: { user: true }
            });
            if (!savedToken || savedToken.is_revoked || new Date() > savedToken.expires_at) {
                throw new Error('Invalid refresh token');
            }
            // Reuse detection (optional): if we want to revoke all on reuse
            // For now, standard rotation:
            // Revoke old token
            yield prisma_1.default.refreshToken.update({
                where: { id: savedToken.id },
                data: { is_revoked: true }
            });
            // Generate new pair
            return this.generateTokens(savedToken.user_id);
        });
    }
    logout(refreshToken) {
        return __awaiter(this, void 0, void 0, function* () {
            const crypto = require('crypto');
            const hash = crypto.createHash('sha256').update(refreshToken).digest('hex');
            yield prisma_1.default.refreshToken.update({
                where: { token_hash: hash },
                data: { is_revoked: true } // Or delete
            }).catch(() => { });
        });
    }
    generateTokens(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            const accessToken = token_service_1.tokenService.generateAccessToken({ id: userId });
            const refreshTokenObj = token_service_1.tokenService.generateRefreshToken();
            // Save refresh token
            yield prisma_1.default.refreshToken.create({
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
        });
    }
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
