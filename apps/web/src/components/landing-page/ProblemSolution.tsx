// "use client";

// import { Check, X } from "lucide-react";
// import { motion } from "framer-motion";

// const ProblemSolution = () => {
//     return (
//         <section className="py-20 md:py-32 bg-slate-900/50">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="text-center max-w-3xl mx-auto mb-16">
//                     <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
//                         Stop learning the hard way
//                     </h2>
//                     <p className="text-lg text-slate-400">
//                         Traditional learning methods are slow, generic, and often frustrating. CodeSensei changes the game.
//                     </p>
//                 </div>

//                 <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
//                     {/* The Old Way */}
//                     <motion.div
//                         initial={{ opacity: 0, x: -20 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true }}
//                         className="p-8 rounded-2xl border border-red-900/30 bg-red-900/5"
//                     >
//                         <div className="flex items-center gap-3 mb-6">
//                             <div className="p-2 rounded-full bg-red-500/10">
//                                 <X className="w-5 h-5 text-red-500" />
//                             </div>
//                             <h3 className="text-xl font-bold text-red-100">The Old Way</h3>
//                         </div>
//                         <ul className="space-y-4">
//                             <li className="flex items-start gap-3 text-red-200/70">
//                                 <X className="w-5 h-5 mt-0.5 shrink-0" />
//                                 <span>Generic tutorials that don&apos;t match your level</span>
//                             </li>
//                             <li className="flex items-start gap-3 text-red-200/70">
//                                 <X className="w-5 h-5 mt-0.5 shrink-0" />
//                                 <span>Stuck on bugs for hours with no help</span>
//                             </li>
//                             <li className="flex items-start gap-3 text-red-200/70">
//                                 <X className="w-5 h-5 mt-0.5 shrink-0" />
//                                 <span>Passive watching without doing</span>
//                             </li>
//                             <li className="flex items-start gap-3 text-red-200/70">
//                                 <X className="w-5 h-5 mt-0.5 shrink-0" />
//                                 <span>Outdated content and bad practices</span>
//                             </li>
//                         </ul>
//                     </motion.div>

//                     {/* The CodeSensei Way */}
//                     <motion.div
//                         initial={{ opacity: 0, x: 20 }}
//                         whileInView={{ opacity: 1, x: 0 }}
//                         viewport={{ once: true }}
//                         className="p-8 rounded-2xl border border-emerald-900/30 bg-emerald-900/5 relative overflow-hidden"
//                     >
//                         <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none" />

//                         <div className="flex items-center gap-3 mb-6">
//                             <div className="p-2 rounded-full bg-emerald-500/10">
//                                 <Check className="w-5 h-5 text-emerald-500" />
//                             </div>
//                             <h3 className="text-xl font-bold text-emerald-100">The CodeSensei Way</h3>
//                         </div>
//                         <ul className="space-y-4">
//                             <li className="flex items-start gap-3 text-emerald-200/80">
//                                 <Check className="w-5 h-5 mt-0.5 shrink-0 text-emerald-500" />
//                                 <span>Hyper-personalized curriculum</span>
//                             </li>
//                             <li className="flex items-start gap-3 text-emerald-200/80">
//                                 <Check className="w-5 h-5 mt-0.5 shrink-0 text-emerald-500" />
//                                 <span>Instant AI debugging and explanation</span>
//                             </li>
//                             <li className="flex items-start gap-3 text-emerald-200/80">
//                                 <Check className="w-5 h-5 mt-0.5 shrink-0 text-emerald-500" />
//                                 <span>Interactive, hands-on coding challenges</span>
//                             </li>
//                             <li className="flex items-start gap-3 text-emerald-200/80">
//                                 <Check className="w-5 h-5 mt-0.5 shrink-0 text-emerald-500" />
//                                 <span>Always up-to-date best practices</span>
//                             </li>
//                         </ul>
//                     </motion.div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default ProblemSolution;


"use client";

import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

const ProblemSolution = () => {
    return (
        <section id="solution" className="py-24 md:py-32 bg-slate-950 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-900/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            Stop learning the <span className="text-indigo-400">hard way</span>
                        </h2>
                        <p className="text-lg text-slate-400">
                            Traditional learning methods are slow, generic, and often frustrating. CodeSensei changes the game with personalized AI mentorship.
                        </p>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* The Old Way */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="p-8 rounded-2xl border border-red-900/30 bg-red-900/5 relative overflow-hidden group hover:border-red-500/30 transition-colors"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-[50px] rounded-full pointer-events-none group-hover:bg-red-500/10 transition-colors" />

                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 rounded-full bg-red-500/10">
                                <X className="w-5 h-5 text-red-500" />
                            </div>
                            <h3 className="text-xl font-bold text-red-100">The Old Way</h3>
                        </div>
                        <ul className="space-y-4">
                            {[
                                "Generic tutorials that don't match your level",
                                "Stuck on bugs for hours with no help",
                                "Passive watching without doing",
                                "Outdated content and bad practices"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-red-200/70">
                                    <X className="w-5 h-5 mt-0.5 shrink-0 opacity-50" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* The CodeSensei Way */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="p-8 rounded-2xl border border-emerald-900/30 bg-emerald-900/5 relative overflow-hidden group hover:border-emerald-500/30 transition-colors"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none group-hover:bg-emerald-500/20 transition-colors" />

                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 rounded-full bg-emerald-500/10">
                                <Check className="w-5 h-5 text-emerald-500" />
                            </div>
                            <h3 className="text-xl font-bold text-emerald-100">The CodeSensei Way</h3>
                        </div>
                        <ul className="space-y-4">
                            {[
                                "Hyper-personalized curriculum based on your goals",
                                "Instant AI debugging and architectural advice",
                                "Interactive, hands-on coding challenges",
                                "Always up-to-date industry best practices"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-emerald-200/80">
                                    <Check className="w-5 h-5 mt-0.5 shrink-0 text-emerald-500" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default ProblemSolution;