"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tokenService = exports.TokenService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = __importDefault(require("crypto"));
class TokenService {
    constructor() {
        this.jwtSecret = process.env.JWT_SECRET || 'supersecret';
        this.jwtExpiresIn = '15m'; // Short-lived access token
    }
    generateAccessToken(payload) {
        return jsonwebtoken_1.default.sign(payload, this.jwtSecret, { expiresIn: this.jwtExpiresIn });
    }
    verifyAccessToken(token) {
        try {
            return jsonwebtoken_1.default.verify(token, this.jwtSecret);
        }
        catch (error) {
            return null;
        }
    }
    generateRefreshToken() {
        const token = crypto_1.default.randomBytes(40).toString('hex');
        const hash = crypto_1.default.createHash('sha256').update(token).digest('hex');
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7); // 7 days expiry
        return { token, hash, expiresAt };
    }
}
exports.TokenService = TokenService;
exports.tokenService = new TokenService();
