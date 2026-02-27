"use client";

import { BrainCircuit } from "lucide-react";

export default function SkillsPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
            <div className="p-6 bg-indigo-500/10 rounded-full border border-indigo-500/20">
                <BrainCircuit className="w-16 h-16 text-indigo-400" />
            </div>
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-white">Saved Skills</h1>
                <p className="text-slate-400 max-w-md mx-auto">
                    This is where you'll find your collection of verified skills and concepts.
                    Feature coming soon!
                </p>
            </div>
        </div>
    );
}
