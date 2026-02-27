"use client";

import { BarChart3 } from "lucide-react";

export default function ProgressPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
            <div className="p-6 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                <BarChart3 className="w-16 h-16 text-emerald-400" />
            </div>
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-white">Progress Tracker</h1>
                <p className="text-slate-400 max-w-md mx-auto">
                    Visualize your learning journey and celebrate your milestones.
                    Feature coming soon!
                </p>
            </div>
        </div>
    );
}
