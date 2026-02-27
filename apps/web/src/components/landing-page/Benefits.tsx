// "use client";

// import { motion } from "framer-motion";
// import { CheckCircle2 } from "lucide-react";

// const benefits = [
//     "Master complex algorithms with visual explanations",
//     "Debug 10x faster with AI-powered root cause analysis",
//     "Build production-ready projects for your portfolio",
//     "Get prepared for technical interviews at top tech companies",
//     "Learn system design with interactive diagrams",
//     "Join a community of ambitious developers",
// ];

// const Benefits = () => {
//     return (
//         <section className="py-20 md:py-32 bg-slate-950 relative">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="flex flex-col lg:flex-row items-center gap-16">

//                     <motion.div
//                         initial={{ opacity: 0, x: -30 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true }}
//                         className="flex-1"
//                     >
//                         <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
//                             Unlock your full <br />
//                             <span className="text-indigo-400">Coding Potential</span>
//                         </h2>
//                         <p className="text-lg text-slate-400 mb-8 leading-relaxed">
//                             Whether you&apos;re a beginner starting your journey or a senior engineer looking to upskill, CodeSensei adapts to your pace and learning style.
//                         </p>

//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                             {benefits.map((benefit, index) => (
//                                 <div key={index} className="flex items-start gap-3">
//                                     <CheckCircle2 className="w-5 h-5 text-indigo-500 mt-1 shrink-0" />
//                                     <span className="text-slate-300">{benefit}</span>
//                                 </div>
//                             ))}
//                         </div>

//                         <div className="mt-10 p-6 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-4">
//                             <div className="flex -space-x-3">
//                                 {[1, 2, 3, 4].map((i) => (
//                                     <div key={i} className={`w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-500`}>
//                                         U{i}
//                                     </div>
//                                 ))}
//                             </div>
//                             <div>
//                                 <div className="text-white font-bold">10,000+ Developers</div>
//                                 <div className="text-slate-500 text-sm">Trust CodeSensei to level up</div>
//                             </div>
//                         </div>
//                     </motion.div>

//                     <motion.div
//                         initial={{ opacity: 0, scale: 0.9 }}
//                         whileInView={{ opacity: 1, scale: 1 }}
//                         viewport={{ once: true }}
//                         className="flex-1 w-full"
//                     >
//                         <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/50 aspect-square md:aspect-video flex items-center justify-center group">
//                             <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 opacity-50 group-hover:opacity-70 transition-opacity" />
//                             <div className="text-center p-8 relative z-10">
//                                 <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">3.5x</div>
//                                 <div className="text-xl text-white font-medium">Faster Learning Speed</div>
//                                 <div className="mt-2 text-slate-400 text-sm">Average improvement reported by users</div>
//                             </div>

//                             {/* Decorative elements */}
//                             <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/30 blur-3xl rounded-full" />
//                             <div className="absolute -top-12 -left-12 w-48 h-48 bg-purple-500/30 blur-3xl rounded-full" />
//                         </div>
//                     </motion.div>

//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Benefits;


"use client";

import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Users, Clock, ShieldCheck, Sparkles } from "lucide-react";

const benefits = [
    "Master complex algorithms with visual explanations",
    "Debug 10x faster with AI-powered root cause analysis",
    "Build production-ready projects for your portfolio",
    "Get prepared for technical interviews at top tech companies",
    "Learn system design with interactive diagrams",
    "Join a community of ambitious developers",
];

const stats = [
    { icon: TrendingUp, value: "3.5x", label: "Faster Learning" },
    { icon: Users, value: "10k+", label: "Active Learners" },
    { icon: Clock, value: "24/7", label: "AI Support" },
    { icon: ShieldCheck, value: "100%", label: "Satisfaction" },
];

const Benefits = () => {
    return (
        <section className="py-20 md:py-32 bg-slate-950 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[100px] -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex-1"
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/30 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-6">
                            <Sparkles className="w-3 h-3" />
                            <span>Why Choose Us</span>
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            Unlock your full <br />
                            <span className="text-indigo-400">Coding Potential</span>
                        </h2>
                        <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                            Whether you&apos;re a beginner starting your journey or a senior engineer looking to upskill, CodeSensei adapts to your pace and learning style.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {benefits.map((benefit, index) => (
                                <div key={index} className="flex items-start gap-3 group">
                                    <CheckCircle2 className="w-5 h-5 text-indigo-500 mt-1 shrink-0 group-hover:text-indigo-400 transition-colors" />
                                    <span className="text-slate-300 group-hover:text-white transition-colors">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-10 p-6 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center gap-4 hover:border-indigo-500/30 transition-colors">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className={`w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-500 hover:scale-110 transition-transform`}>
                                        U{i}
                                    </div>
                                ))}
                            </div>
                            <div>
                                <div className="text-white font-bold">10,000+ Developers</div>
                                <div className="text-slate-500 text-sm">Trust CodeSensei to level up</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex-1 w-full"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900/50 aspect-square md:aspect-video flex items-center justify-center group">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 opacity-50 group-hover:opacity-70 transition-opacity duration-500" />

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 gap-4 p-8 w-full max-w-md relative z-10">
                                {stats.map((stat, idx) => (
                                    <div key={idx} className="p-4 rounded-xl bg-slate-950/50 border border-white/5 text-center hover:border-indigo-500/30 transition-colors">
                                        <stat.icon className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
                                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                                        <div className="text-xs text-slate-500">{stat.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/30 blur-3xl rounded-full" />
                            <div className="absolute -top-12 -left-12 w-48 h-48 bg-purple-500/30 blur-3xl rounded-full" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Benefits;