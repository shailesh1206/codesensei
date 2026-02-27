/**
 * Centralized configuration for the web application.
 * Values are pulled from environment variables defined in .env files.
 */
export const config = {
    auth: {
        apiUrl: process.env.NEXT_PUBLIC_AUTH_API_URL || 'http://localhost:3001',
    },
    roadmap: {
        apiUrl: process.env.NEXT_PUBLIC_ROADMAP_API_URL || 'http://localhost:3002',
    },
    learning: {
        apiUrl: process.env.NEXT_PUBLIC_LEARNING_API_URL || 'http://localhost:3003',
    },
    isDev: process.env.NODE_ENV === 'development',
    isProd: process.env.NODE_ENV === 'production',
};

export default config;
