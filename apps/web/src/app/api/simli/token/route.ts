import { NextResponse } from 'next/server';

export async function POST() {
    try {
        const SIMLI_API_KEY = process.env.SIMLI_API_KEY;

        if (!SIMLI_API_KEY) {
            return NextResponse.json(
                { error: 'Missing Simli API key in environment' },
                { status: 500 }
            );
        }

        // Default Avatar face ID - you can change to a specific one
        const faceId = "5514e24d-6086-46a3-ace4-6a7264e5cb7c";

        const tokenResponse = await fetch('https://api.simli.ai/compose/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-simli-api-key': SIMLI_API_KEY
            },
            body: JSON.stringify({
                faceId: faceId,
                handleSilence: true,
                maxSessionLength: 3600,
                maxIdleTime: 300,
            })
        });

        if (!tokenResponse.ok) {
            throw new Error(`Simli Token API returned ${tokenResponse.status} ${await tokenResponse.text()}`);
        }

        const tokenData = await tokenResponse.json();

        // Fetch ICE Servers for WebRTC P2P
        const iceResponse = await fetch('https://api.simli.ai/compose/ice', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'x-simli-api-key': SIMLI_API_KEY
            }
        });

        let iceServers = [{ urls: ["stun:stun.l.google.com:19302"] }];
        if (iceResponse.ok) {
            iceServers = await iceResponse.json();
        }

        return NextResponse.json({
            session_token: tokenData.session_token,
            ice_servers: iceServers
        });


    } catch (error: any) {
        console.error('Error generating Simli session:', error);
        return NextResponse.json(
            { error: 'Failed to generate session' },
            { status: 500 }
        );
    }
}
