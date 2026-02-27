"use client";

import { motion } from "framer-motion";
import { GitBranch, GitCommit, GitMerge } from "lucide-react";

const steps = [
    {
        icon: GitBranch,
        title: "Connect & Assess",
        description: "Link your GitHub or take a rapid assessment. CodeSensei analyzes your syntax, logic, and problem-solving patterns.",
        color: "text-blue-400",
        bg: "bg-blue-500/10",
    },
    {
        icon: GitCommit,
        title: "Get Your Roadmap",
        description: "Receive a dynamic, level-by-level plan. We focus on your weak points and skip what you already know.",
        color: "text-purple-400",
        bg: "bg-purple-500/10",
    },
    {
        icon: GitMerge,
        title: "Build & Master",
        description: "Start coding real-world projects in our sandbox. Get instant feedback on every line of code you write.",
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
    },
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-24 md:py-32 bg-slate-950 border-t border-slate-900 overflow-hidden relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-indigo-900/10 blur-[100px] rounded-[100%] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="mb-20 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Your Path to <span className="text-indigo-400">Senior Engineer</span>
                    </h2>
                </div>

                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-[60px] left-0 w-full h-[2px] bg-slate-800">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent w-1/2 animate-shimmer-slide opacity-50" />
                    </div>

                    <div className="grid md:grid-cols-3 gap-12 relative">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="relative z-10 group"
                            >
                                <div className="flex flex-col items-center text-center">
                                    {/* Ring Container */}
                                    <div className="relative mb-8">
                                        <div className={`w-32 h-32 rounded-full border-4 border-slate-950 bg-slate-900 flex items-center justify-center relative z-20 group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                                            <div className={`w-24 h-24 rounded-full ${step.bg} flex items-center justify-center`}>
                                                <step.icon className={`w-10 h-10 ${step.color}`} />
                                            </div>
                                        </div>
                                        {/* Glow behind ring */}
                                        <div className={`absolute inset-0 ${step.bg} blur-2xl rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-500 z-10`} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                                    <p className="text-slate-400 leading-relaxed max-w-xs">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
