"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const FinalCTA = () => {
    return (
        <section className="py-20 md:py-32 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-indigo-950/20 to-slate-950" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/20 rounded-full blur-[120px]" />

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-6">
                        <Sparkles className="w-4 h-4" />
                        <span>Start Your Journey Today</span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                        Ready to code like a <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">pro</span>?
                    </h2>
                    <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Join CodeSensei today and transform your coding journey.
                        No credit card required for the free learning track.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/signup"
                            className="group w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-[0_0_30px_rgba(79,70,229,0.3)] hover:shadow-[0_0_40px_rgba(79,70,229,0.5)] flex items-center justify-center gap-2 hover:-translate-y-1"
                        >
                            Start for Free
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link
                            href="/demo"
                            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/50 border border-slate-700 text-white font-semibold hover:bg-slate-800 hover:border-slate-600 transition-all flex items-center justify-center"
                        >
                            Schedule a Demo
                        </Link>
                    </div>

                    <p className="mt-8 text-sm text-slate-500">
                        Join 10,000+ developers already learning with CodeSensei
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default FinalCTA;