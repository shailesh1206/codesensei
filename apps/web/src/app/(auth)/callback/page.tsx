'use client';

import { useEffect, Suspense, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

function CallbackContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { login } = useAuth();
    const dataFetchCalled = useRef(false);

    useEffect(() => {
        const accessToken = searchParams.get('accessToken');
        const refreshToken = searchParams.get('refreshToken');

        if (accessToken && refreshToken) {
            if (dataFetchCalled.current) return;
            dataFetchCalled.current = true;

            // Set token temporarily for the API request
            localStorage.setItem('token', accessToken);

            // Fetch user profile
            fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/auth/me`, {
                headers: {
                    'Authorization': `Bearer ${accessToken}`
                }
            })
                .then(res => {
                    if (!res.ok) throw new Error('Failed to fetch user');
                    return res.json();
                })
                .then(data => {
                    // Now we have the user, log them in fully via Context
                    login(accessToken, refreshToken, data.user);
                }) // Removed inner router.push, relied on login's router.push or handled here? 
                // Actually login() does push, so we are good.
                .catch(err => {
                    console.error("OAuth callback error:", err);
                    router.push('/login?error=OAuthFailed');
                });
        } else {
            // Avoid redirecting if we are just waiting for params or something? 
            // But if params are missing entirely on load, it's an error.
            if (!accessToken && !refreshToken) {
                router.push('/login?error=OAuthFailed');
            }
        }
    }, [router, searchParams, login]);

    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">Authenticating...</h2>
                <p>Please wait while we log you in.</p>
            </div>
        </div>
    );
}

export default function CallbackPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CallbackContent />
        </Suspense>
    );
}
