import axios from 'axios';

interface GoogleUserResult {
    id: string;
    email: string;
    verified_email: boolean;
    name: string;
    picture: string;
}

interface GithubUserResult {
    id: number;
    login: string;
    name: string;
    email: string | null;
    avatar_url: string;
}

export class OAuthService {
    // Google OAuth
    getGoogleAuthURL(): string {
        const rootUrl = 'https://accounts.google.com/o/oauth2/v2/auth';
        const options = {
            redirect_uri: process.env.GOOGLE_CALLBACK_URL as string,
            client_id: process.env.GOOGLE_CLIENT_ID as string,
            access_type: 'offline',
            response_type: 'code',
            prompt: 'consent',
            scope: [
                'https://www.googleapis.com/auth/userinfo.profile',
                'https://www.googleapis.com/auth/userinfo.email',
            ].join(' '),
        };
        return `${rootUrl}?${new URLSearchParams(options).toString()}`;
    }

    async validateGoogleUser(code: string): Promise<GoogleUserResult> {
        // Exchange code for tokens
        const { data: { access_token, id_token } } = await axios.post(
            'https://oauth2.googleapis.com/token',
            {
                code,
                client_id: process.env.GOOGLE_CLIENT_ID,
                client_secret: process.env.GOOGLE_CLIENT_SECRET,
                redirect_uri: process.env.GOOGLE_CALLBACK_URL,
                grant_type: 'authorization_code',
            }
        );

        // Get user info
        const { data: user } = await axios.get<GoogleUserResult>(
            `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${access_token}`,
            {
                headers: {
                    Authorization: `Bearer ${id_token}`,
                },
            }
        );

        return user;
    }

    // GitHub OAuth
    getGithubAuthURL(): string {
        const rootUrl = 'https://github.com/login/oauth/authorize';
        const options = {
            client_id: process.env.GITHUB_CLIENT_ID as string,
            redirect_uri: process.env.GITHUB_CALLBACK_URL as string,
            scope: 'user:email',
        };
        return `${rootUrl}?${new URLSearchParams(options).toString()}`;
    }

    async validateGithubUser(code: string): Promise<GithubUserResult> {
        const { data: tokenData } = await axios.post(
            'https://github.com/login/oauth/access_token',
            {
                client_id: process.env.GITHUB_CLIENT_ID,
                client_secret: process.env.GITHUB_CLIENT_SECRET,
                code,
                redirect_uri: process.env.GITHUB_CALLBACK_URL,
            },
            {
                headers: { Accept: 'application/json' }
            }
        );

        const accessToken = tokenData.access_token;

        const { data: user } = await axios.get<GithubUserResult>('https://api.github.com/user', {
            headers: { Authorization: `Bearer ${accessToken}` },
        });

        // GitHub email privacy: if email is null, fetch it separately
        if (!user.email) {
            const { data: emails } = await axios.get('https://api.github.com/user/emails', {
                headers: { Authorization: `Bearer ${accessToken}` },
            });
            const primaryEmail = emails.find((email: any) => email.primary && email.verified);
            user.email = primaryEmail ? primaryEmail.email : null;
        }

        return user;
    }
}

export const oauthService = new OAuthService();
