import axios from 'axios';
import { authenticator } from 'otplib';

const API_URL = 'http://localhost:3001/auth';
const TEST_EMAIL = `test_mfa_${Date.now()}@example.com`;
const TEST_PASSWORD = 'Password123!';

async function runTest() {
    console.log('🚀 Starting MFA Backend Verification...');

    try {
        // 1. Signup
        console.log('\n1. Registering new user...');
        const signupRes = await axios.post(`${API_URL}/signup`, {
            email: TEST_EMAIL,
            password: TEST_PASSWORD,
            full_name: 'MFA Tester'
        });
        const { accessToken, user } = signupRes.data;
        console.log('✅ Registered:', user.email);

        // 2. Setup MFA
        console.log('\n2. Initiating MFA Setup...');
        const setupRes = await axios.post(`${API_URL}/mfa/setup`, {}, {
            headers: { Authorization: `Bearer ${accessToken}` }
        });
        const { secret, qrCodeUrl } = setupRes.data;
        console.log('✅ MFA Setup Started. Secret:', secret);

        // 3. Verify MFA Setup
        console.log('\n3. Verifying MFA Setup using generated OTP...');
        const token = authenticator.generate(secret);
        await axios.post(`${API_URL}/mfa/verify-setup`, { token }, {
            headers: { Authorization: `Bearer ${accessToken}` }
        });
        console.log('✅ MFA Enabled Successfully');

        // 4. Logout (optional, just to simulate flow)

        // 5. Login (Should get mfaRequired)
        console.log('\n4. Attempting Login (Expect mfaRequired)...');
        const loginRes = await axios.post(`${API_URL}/login`, {
            email: TEST_EMAIL,
            password: TEST_PASSWORD
        });

        if (loginRes.data.mfaRequired && loginRes.data.userId) {
            console.log('✅ Login Response: MFA Required');

            // 6. Verify MFA Login
            console.log('\n5. Verifying Login with OTP...');
            const loginToken = authenticator.generate(secret);
            const verifyRes = await axios.post(`${API_URL}/mfa/verify-login`, {
                userId: loginRes.data.userId,
                token: loginToken
            });

            if (verifyRes.data.accessToken) {
                console.log('✅ MFA Login Successful! Access Token received.');
            } else {
                throw new Error('Failed to get access token after MFA verify');
            }

        } else {
            throw new Error('Expected mfaRequired response, got: ' + JSON.stringify(loginRes.data));
        }

        console.log('\n🎉 ALL MFA TESTS PASSED!');

    } catch (error: any) {
        console.error('\n❌ TEST FAILED:', error.response?.data || error.message);
        process.exit(1);
    }
}

runTest();
