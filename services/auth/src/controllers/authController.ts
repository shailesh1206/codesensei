import { Request, Response } from 'express';
import { z } from 'zod';
import { authService } from '../services/auth.service';
import { oauthService } from '../services/oauth.service';

const signupSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8),
    full_name: z.string().min(2),
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});

export const signup = async (req: Request, res: Response): Promise<void> => {
    try {
        const validatedData = signupSchema.parse(req.body);
        const result = await authService.register(validatedData);
        res.status(201).json(result);
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: error.issues });
        } else if (error.message === 'User already exists') {
            res.status(409).json({ error: error.message });
        } else {
            console.error('Signup error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};

export const login = async (req: Request, res: Response): Promise<void> => {
    try {
        const validatedData = loginSchema.parse(req.body);
        const result = await authService.login(validatedData);
        res.status(200).json(result);
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: error.issues });
        } else if (error.message === 'Invalid credentials') {
            res.status(401).json({ error: error.message });
        } else {
            console.error('Login error:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
    try {
        const { refreshToken } = req.body;
        if (refreshToken) {
            await authService.logout(refreshToken);
        }
        res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Logout failed' });
    }
};

export const refreshToken = async (req: Request, res: Response): Promise<void> => {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) {
            res.status(400).json({ error: 'Refresh token required' });
            return;
        }
        const result = await authService.refreshToken(refreshToken);
        res.status(200).json(result);
    } catch (error: any) {
        res.status(401).json({ error: 'Invalid refresh token' });
    }
};

export const googleLogin = (req: Request, res: Response): void => {
    const url = oauthService.getGoogleAuthURL();
    res.redirect(url);
};

export const googleCallback = async (req: Request, res: Response): Promise<void> => {
    try {
        const code = req.query.code as string;
        const googleUser = await oauthService.validateGoogleUser(code);

        const result = await authService.loginWithOAuth({
            email: googleUser.email,
            full_name: googleUser.name,
            provider: 'google',
            provider_id: googleUser.id,
            picture: googleUser.picture
        });

        res.redirect(`http://localhost:3000/callback?accessToken=${result.accessToken}&refreshToken=${result.refreshToken}`);
    } catch (error) {
        console.error('Google Auth Error:', error);
        res.redirect('http://localhost:3000/login?error=GoogleAuthFailed');
    }
};

export const githubLogin = (req: Request, res: Response): void => {
    const url = oauthService.getGithubAuthURL();
    res.redirect(url);
};

export const githubCallback = async (req: Request, res: Response): Promise<void> => {
    try {
        const code = req.query.code as string;
        const githubUser = await oauthService.validateGithubUser(code);

        const result = await authService.loginWithOAuth({
            email: githubUser.email || `github_${githubUser.id}@no-email.com`,
            full_name: githubUser.name || githubUser.login,
            provider: 'github',
            provider_id: githubUser.id.toString(),
            picture: githubUser.avatar_url
        });

        res.redirect(`http://localhost:3000/callback?accessToken=${result.accessToken}&refreshToken=${result.refreshToken}`);
    } catch (error) {
        console.error('GitHub Auth Error:', error);
        res.redirect('http://localhost:3000/login?error=GithubAuthFailed');
    }
};
export const me = async (req: Request, res: Response): Promise<void> => {
    try {
        // req.user is set by authenticate middleware
        const user = (req as any).user;
        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }
        res.status(200).json({ user });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch user profile' });
    }
};

export const setupMFA = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = (req as any).user.id;
        const result = await authService.setupMFA(userId);
        res.status(200).json(result);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'MFA setup failed' });
    }
};

export const verifyMFASetup = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = (req as any).user.id;
        const { token } = req.body;
        if (!token) {
            res.status(400).json({ error: 'Token is required' });
            return;
        }
        const result = await authService.verifyMFASetup(userId, token);
        res.status(200).json(result);
    } catch (error: any) {
        res.status(400).json({ error: error.message || 'Invalid token' });
    }
};

export const verifyMFALogin = async (req: Request, res: Response): Promise<void> => {
    try {
        const { userId, token } = req.body;
        if (!userId || !token) {
            res.status(400).json({ error: 'UserId and Token are required' });
            return;
        }
        const result = await authService.verifyMFALogin(userId, token);
        res.status(200).json(result);
    } catch (error: any) {
        res.status(401).json({ error: error.message || 'Invalid MFA token' });
    }
};
