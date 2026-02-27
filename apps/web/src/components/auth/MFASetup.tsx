"use client";

import { useState } from "react";
import api from "@/lib/api";
import { Loader2, Shield, Check, Copy } from "lucide-react";

export default function MFASetup() {
    const [step, setStep] = useState<'init' | 'verify' | 'success'>('init');
    const [secret, setSecret] = useState("");
    const [qrCode, setQrCode] = useState("");
    const [token, setToken] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const startSetup = async () => {
        setIsLoading(true);
        setError("");
        try {
            const res = await api.post('/auth/mfa/setup');
            setSecret(res.data.secret);
            setQrCode(res.data.qrCodeUrl);
            setStep('verify');
        } catch (err: any) {
            setError(err.response?.data?.error || "Failed to start setup");
        } finally {
            setIsLoading(false);
        }
    };

    const verifySetup = async () => {
        setIsLoading(true);
        setError("");
        try {
            await api.post('/auth/mfa/verify-setup', { token });
            setStep('success');
        } catch (err: any) {
            setError(err.response?.data?.error || "Invalid OTP");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <div className="flex items-center gap-4 mb-6">
                <div className="h-10 w-10 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                    <Shield className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-white">Two-Factor Authentication</h3>
                    <p className="text-slate-400 text-sm">Add an extra layer of security to your account.</p>
                </div>
            </div>

            {step === 'init' && (
                <button
                    onClick={startSetup}
                    disabled={isLoading}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors flex items-center gap-2"
                >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
                    Enable MFA
                </button>
            )}

            {step === 'verify' && (
                <div className="space-y-6">
                    <div className="bg-white p-4 rounded-xl w-fit mx-auto">
                        <img src={qrCode} alt="MFA QR Code" className="w-48 h-48" />
                    </div>

                    <div className="bg-slate-950 p-4 rounded-lg flex items-center justify-between border border-slate-800">
                        <code className="text-indigo-300 font-mono tracking-wider">{secret}</code>
                        <button
                            onClick={() => navigator.clipboard.writeText(secret)}
                            className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white"
                        >
                            <Copy className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="space-y-4">
                        <label className="block text-sm font-medium text-slate-300">Enter verification code</label>
                        <input
                            type="text"
                            value={token}
                            onChange={(e) => setToken(e.target.value)}
                            placeholder="000000"
                            className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                            maxLength={6}
                        />
                        {error && <p className="text-red-400 text-sm">{error}</p>}

                        <div className="flex gap-3">
                            <button
                                onClick={verifySetup}
                                disabled={isLoading || token.length !== 6}
                                className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
                            >
                                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify & Enable"}
                            </button>
                            <button
                                onClick={() => setStep('init')}
                                className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {step === 'success' && (
                <div className="text-center py-4">
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
                        <Check className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">MFA Enabled!</h3>
                    <p className="text-slate-400 mb-6">Your account is now secured with two-factor authentication.</p>
                </div>
            )}
        </div>
    );
}
