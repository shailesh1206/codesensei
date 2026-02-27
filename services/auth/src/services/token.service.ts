import jwt from 'jsonwebtoken';
import crypto from 'crypto';

export class TokenService {
    private readonly jwtSecret: string;
    private readonly jwtExpiresIn: string;

    constructor() {
        this.jwtSecret = process.env.JWT_SECRET || 'supersecret';
        this.jwtExpiresIn = '15m'; // Short-lived access token
    }

    generateAccessToken(payload: object): string {
        return jwt.sign(payload, this.jwtSecret, { expiresIn: this.jwtExpiresIn } as jwt.SignOptions);
    }

    verifyAccessToken(token: string): any {
        try {
            return jwt.verify(token, this.jwtSecret);
        } catch (error) {
            return null;
        }
    }

    generateRefreshToken(): { token: string; hash: string; expiresAt: Date } {
        const token = crypto.randomBytes(40).toString('hex');
        const hash = crypto.createHash('sha256').update(token).digest('hex');
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7); // 7 days expiry

        return { token, hash, expiresAt };
    }
}

export const tokenService = new TokenService();
