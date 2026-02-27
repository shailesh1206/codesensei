"use client";

import { motion } from "framer-motion";
import { Users, Terminal, TrendingUp } from "lucide-react";

const stats = [
    { label: "Active Learners", value: "10k+", icon: Users },
    { label: "Code Reviews", value: "1M+", icon: Terminal },
    { label: "Avg. Skill Growth", value: "3.5x", icon: TrendingUp },
];

const SocialProof = () => {
    return (
        <section className="py-10 border-y border-white/5 bg-slate-950/50 backdrop-blur-sm relative overflow-hidden">
            {/* Subtle gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/5 via-transparent to-violet-900/5" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/5">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-center justify-center gap-4 py-4 md:py-0"
                        >
                            <div className="p-3 rounded-2xl bg-slate-900 border border-white/5 shadow-lg">
                                <stat.icon className="w-6 h-6 text-indigo-400" />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-white">{stat.value}</div>
                                <div className="text-sm text-slate-500">{stat.label}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SocialProof;