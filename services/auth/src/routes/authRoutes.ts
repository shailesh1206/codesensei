import { Router } from 'express';
import { signup, login, refreshToken, logout, googleLogin, googleCallback, githubLogin, githubCallback, me } from '../controllers/authController';
import { authLimiter, loginLimiter } from '../middleware/rateLimiter';
import { authenticate } from '../middleware/authenticate';

const router = Router();

router.post('/signup', authLimiter, signup);
router.post('/login', loginLimiter, login);
router.post('/refresh-token', refreshToken);
router.post('/logout', logout);
router.get('/me', authenticate, me);

// OAuth Routes
// OAuth Routes
router.get('/google', googleLogin);
router.get('/google/callback', googleCallback);
router.get('/github', githubLogin);
router.get('/github/callback', githubCallback);

// MFA Routes
import { setupMFA, verifyMFASetup, verifyMFALogin } from '../controllers/authController';
router.post('/mfa/setup', authenticate, setupMFA);
router.post('/mfa/verify-setup', authenticate, verifyMFASetup);
router.post('/mfa/verify-login', verifyMFALogin);

export default router;
