"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
    {
        q: "How is CodeSensei different from other coding platforms?",
        a: "Unlike static video courses, CodeSensei provides a live, AI-powered mentor that analyzes your specific code in real-time. We don't just tell you what to type; we explain why, debug your logic, and adapt the curriculum to your weak points."
    },
    {
        q: "Can I use my own IDE or is it browser-only?",
        a: "While our Cloud Sandbox is powerful and requires no setup, we also offer a VS Code extension. This allows you to get AI mentorship directly in your local development environment with a single click."
    },
    {
        q: "Is the AI mentor actually helpful for advanced topics?",
        a: "Absolutely. Our AI is trained on millions of codebases, including enterprise-level architecture. It excels at System Design, refactoring legacy code, and optimizing algorithms—tasks usually reserved for senior engineers."
    },
    {
        q: "What happens to my data and code?",
        a: "Your privacy is paramount. Your code is encrypted in transit and at rest. We never use your proprietary code to train our public models. You can delete your data at any time."
    },
    {
        q: "Can I switch plans or cancel anytime?",
        a: "Yes, you can upgrade, downgrade, or cancel your subscription at any time from your account settings. If you cancel, you'll retain access until the end of your billing period."
    }
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/5 rounded-full blur-[150px]" />

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/30 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
                        <HelpCircle className="w-3 h-3" />
                        <span>Got Questions?</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                        Frequently Asked Questions
                    </h2>
                </motion.div>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <div className={cn(
                                "border rounded-xl overflow-hidden transition-all duration-300",
                                openIndex === idx
                                    ? "bg-slate-900/50 border-indigo-500/30 shadow-lg shadow-indigo-500/5"
                                    : "bg-slate-900/20 border-slate-800 hover:border-slate-700"
                            )}>
                                <button
                                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                                >
                                    <span className={cn(
                                        "font-semibold transition-colors",
                                        openIndex === idx ? "text-white" : "text-slate-300 group-hover:text-white"
                                    )}>{faq.q}</span>
                                    <div className={cn(
                                        "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                                        openIndex === idx ? "bg-indigo-500/20 rotate-180" : "bg-slate-800 group-hover:bg-slate-700"
                                    )}>
                                        <ChevronDown className={cn(
                                            "w-5 h-5 transition-colors",
                                            openIndex === idx ? "text-indigo-400" : "text-slate-400"
                                        )} />
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {openIndex === idx && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                                                {faq.a}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Add import for cn utility
import { cn } from "@/lib/utils";

export default FAQ;