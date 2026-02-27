"use client";

import MFASetup from "@/components/auth/MFASetup";

export default function SecuritySettingsPage() {
    return (
        <div className="max-w-4xl mx-auto p-6 space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white mb-2">Security Settings</h1>
                <p className="text-slate-400">Manage your account security and authentication methods.</p>
            </div>

            <div className="space-y-6">
                {/* Two-Factor Authentication Section */}
                <section>
                    <MFASetup />
                </section>

                {/* Password Change Section (Placeholder) */}
                <section className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 opacity-50 pointer-events-none">
                    <h3 className="text-lg font-semibold text-white mb-4">Change Password</h3>
                    <p className="text-slate-400 text-sm">Update your password regularly to keep your account secure.</p>
                    {/* Add Password Change Form Here later */}
                </section>
            </div>
        </div>
    );
}
