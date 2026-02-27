// "use client";

// import { motion } from "framer-motion";
// import { Terminal, Brain, MessageSquare, Zap, Target, Award } from "lucide-react";

// const Features = () => {
//     return (
//         <section id="features" className="py-24 md:py-32 bg-slate-950 relative overflow-hidden">

//             {/* Background Grid */}
//             <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] pointer-events-none" />
//             <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pointer-events-none" />

//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//                 <div className="text-center max-w-3xl mx-auto mb-20">
//                     <motion.div
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/30 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4"
//                     >
//                         <Zap className="w-3 h-3" />
//                         <span>Powerhouse Features</span>
//                     </motion.div>

//                     <motion.h2
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.1 }}
//                         className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
//                     >
//                         Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Master Code</span>
//                     </motion.h2>

//                     <motion.p
//                         initial={{ opacity: 0, y: 20 }}
//                         whileInView={{ opacity: 1, y: 0 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.2 }}
//                         className="text-lg text-slate-400"
//                     >
//                         Replace generic tutorials with an intelligent ecosystem. CodeSensei provides the tools, feedback, and environment you need to grow 10x faster.
//                     </motion.p>
//                 </div>

//                 {/* Bento Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">

//                     {/* Large Item: AI Analysis */}
//                     <motion.div
//                         initial={{ opacity: 0, scale: 0.95 }}
//                         whileInView={{ opacity: 1, scale: 1 }}
//                         viewport={{ once: true }}
//                         className="col-span-1 md:col-span-6 lg:col-span-8 row-span-2 relative p-8 rounded-3xl bg-slate-900/40 border border-white/5 overflow-hidden group hover:border-indigo-500/30 transition-colors"
//                     >
//                         <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
//                         <div className="relative z-10 h-full flex flex-col justify-between">
//                             <div className="mb-6">
//                                 <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4">
//                                     <Brain className="w-6 h-6 text-indigo-400" />
//                                 </div>
//                                 <h3 className="text-2xl font-bold text-white mb-2">Deep AI Analysis</h3>
//                                 <p className="text-slate-400 max-w-md">Our AI doesn&apos;t just check syntax. It understands architecture, suggests patterns, and catches logical errors before you run the code.</p>
//                             </div>

//                             {/* Mock UI */}
//                             <div className="w-full h-48 bg-slate-950/50 rounded-xl border border-white/5 p-4 font-mono text-xs overflow-hidden relative">
//                                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />
//                                 <div className="space-y-2 opacity-70">
//                                     <div className="flex gap-2"><span className="text-purple-400">class</span> <span className="text-yellow-300">AuthService</span> <span className="text-white">{"{"}</span></div>
//                                     <div className="flex gap-2 pl-4"><span className="text-slate-500">{`// Analysis: Pattern is secure but inefficient`}</span></div>
//                                     <div className="flex gap-2 pl-4"><span className="text-purple-400">async</span> <span className="text-blue-400">login</span>() <span className="text-white">{"{ ... }"}</span></div>
//                                     <div className="flex gap-2 text-white">{"}"}</div>
//                                 </div>
//                                 {/* Overlay Badge */}
//                                 <div className="absolute bottom-4 right-4 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-2">
//                                     <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
//                                     <span className="text-emerald-400 text-[10px] font-bold uppercase">Optimized</span>
//                                 </div>
//                             </div>
//                         </div>
//                     </motion.div>

//                     {/* Tall Item: Interactive Sandbox */}
//                     <motion.div
//                         initial={{ opacity: 0, scale: 0.95 }}
//                         whileInView={{ opacity: 1, scale: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.1 }}
//                         className="col-span-1 md:col-span-3 lg:col-span-4 row-span-2 relative p-8 rounded-3xl bg-slate-900/40 border border-white/5 overflow-hidden group hover:border-orange-500/30 transition-colors"
//                     >
//                         <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
//                         <div className="flex flex-col h-full">
//                             <div className="mb-4">
//                                 <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-4">
//                                     <Terminal className="w-6 h-6 text-orange-400" />
//                                 </div>
//                                 <h3 className="text-xl font-bold text-white mb-2">Cloud Sandbox</h3>
//                                 <p className="text-slate-400 text-sm">Run Node, Python, Rust, and Go instantly from your browser with zero setup.</p>
//                             </div>
//                             <div className="flex-1 rounded-xl bg-slate-950/80 border border-white/5 p-4 mt-4 relative overflow-hidden">
//                                 <div className="absolute top-2 right-2 flex gap-1">
//                                     <div className="w-2 h-2 rounded-full bg-red-500/20" />
//                                     <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
//                                     <div className="w-2 h-2 rounded-full bg-green-500/20" />
//                                 </div>
//                                 <div className="mt-4 font-mono text-[10px] text-slate-300">
//                                     $ cargo run<br />
//                                     <span className="text-emerald-400">Compiling codesensei v0.1.0...</span><br />
//                                     <span className="text-emerald-400">Finished dev [unoptimized] target(s)</span><br />
//                                     Running `target/debug/app`
//                                 </div>
//                             </div>
//                         </div>
//                     </motion.div>

//                     {/* Medium Item: Real-time Feedback */}
//                     <motion.div
//                         initial={{ opacity: 0, scale: 0.95 }}
//                         whileInView={{ opacity: 1, scale: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.2 }}
//                         className="col-span-1 md:col-span-4 lg:col-span-4 p-8 rounded-3xl bg-slate-900/40 border border-white/5 overflow-hidden group hover:border-blue-500/30 transition-colors"
//                     >
//                         <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
//                         <div className="flex items-start gap-4">
//                             <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
//                                 <MessageSquare className="w-5 h-5 text-blue-400" />
//                             </div>
//                             <div>
//                                 <h3 className="text-lg font-bold text-white mb-1">Instant Feedback</h3>
//                                 <p className="text-sm text-slate-400">Like a senior dev watching over your shoulder.</p>
//                             </div>
//                         </div>
//                     </motion.div>

//                     {/* Medium Item: Personalized Paths */}
//                     <motion.div
//                         initial={{ opacity: 0, scale: 0.95 }}
//                         whileInView={{ opacity: 1, scale: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.3 }}
//                         className="col-span-1 md:col-span-4 lg:col-span-4 p-8 rounded-3xl bg-slate-900/40 border border-white/5 overflow-hidden group hover:border-emerald-500/30 transition-colors"
//                     >
//                         <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
//                         <div className="flex items-start gap-4">
//                             <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
//                                 <Target className="w-5 h-5 text-emerald-400" />
//                             </div>
//                             <div>
//                                 <h3 className="text-lg font-bold text-white mb-1">Adaptive Learning</h3>
//                                 <p className="text-sm text-slate-400">Curriculum that adapts to your coding pace.</p>
//                             </div>
//                         </div>
//                     </motion.div>

//                     {/* Medium Item: Certification */}
//                     <motion.div
//                         initial={{ opacity: 0, scale: 0.95 }}
//                         whileInView={{ opacity: 1, scale: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.4 }}
//                         className="col-span-1 md:col-span-4 lg:col-span-4 p-8 rounded-3xl bg-slate-900/40 border border-white/5 overflow-hidden group hover:border-pink-500/30 transition-colors"
//                     >
//                         <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
//                         <div className="flex items-start gap-4">
//                             <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center shrink-0">
//                                 <Award className="w-5 h-5 text-pink-400" />
//                             </div>
//                             <div>
//                                 <h3 className="text-lg font-bold text-white mb-1">Verified Skills</h3>
//                                 <p className="text-sm text-slate-400">Earn certificates that actually mean something.</p>
//                             </div>
//                         </div>
//                     </motion.div>

//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Features;


"use client";

import { motion } from "framer-motion";
import { Terminal, Brain, MessageSquare, Zap, Target, Award, ArrowRight } from "lucide-react";

const Features = () => {
    return (
        <section id="features" className="py-24 md:py-32 bg-slate-950 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/30 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4"
                    >
                        <Zap className="w-3 h-3" />
                        <span>Powerhouse Features</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight"
                    >
                        Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Master Code</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-400"
                    >
                        Replace generic tutorials with an intelligent ecosystem. CodeSensei provides the tools, feedback, and environment you need to grow 10x faster.
                    </motion.p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">

                    {/* Large Item: AI Analysis */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="col-span-1 md:col-span-6 lg:col-span-8 row-span-2 relative p-8 rounded-3xl bg-slate-900/40 border border-white/5 overflow-hidden group hover:border-indigo-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div className="mb-6">
                                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                                    <Brain className="w-6 h-6 text-indigo-400" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Deep AI Analysis</h3>
                                <p className="text-slate-400 max-w-md">Our AI doesn't just check syntax. It understands architecture, suggests patterns, and catches logical errors before you run the code.</p>
                            </div>

                            {/* Mock UI */}
                            <div className="w-full h-48 bg-slate-950/50 rounded-xl border border-white/5 p-4 font-mono text-xs overflow-hidden relative group-hover:border-indigo-500/20 transition-colors">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />
                                <div className="space-y-2 opacity-70">
                                    <div className="flex gap-2"><span className="text-purple-400">class</span> <span className="text-yellow-300">AuthService</span> <span className="text-white">{"{"}</span></div>
                                    <div className="flex gap-2 pl-4"><span className="text-slate-500">{`// Analysis: Pattern is secure but inefficient`}</span></div>
                                    <div className="flex gap-2 pl-4"><span className="text-purple-400">async</span> <span className="text-blue-400">login</span>() <span className="text-white">{"{ ... }"}</span></div>
                                    <div className="flex gap-2 text-white">{"}"}</div>
                                </div>
                                {/* Overlay Badge */}
                                <div className="absolute bottom-4 right-4 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-emerald-400 text-[10px] font-bold uppercase">Optimized</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Tall Item: Interactive Sandbox */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="col-span-1 md:col-span-3 lg:col-span-4 row-span-2 relative p-8 rounded-3xl bg-slate-900/40 border border-white/5 overflow-hidden group hover:border-orange-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-500/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="flex flex-col h-full">
                            <div className="mb-4">
                                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-colors">
                                    <Terminal className="w-6 h-6 text-orange-400" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">Cloud Sandbox</h3>
                                <p className="text-slate-400 text-sm">Run Node, Python, Rust, and Go instantly from your browser with zero setup.</p>
                            </div>
                            <div className="flex-1 rounded-xl bg-slate-950/80 border border-white/5 p-4 mt-4 relative overflow-hidden group-hover:border-orange-500/20 transition-colors">
                                <div className="absolute top-2 right-2 flex gap-1">
                                    <div className="w-2 h-2 rounded-full bg-red-500/20" />
                                    <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
                                    <div className="w-2 h-2 rounded-full bg-green-500/20" />
                                </div>
                                <div className="mt-4 font-mono text-[10px] text-slate-300">
                                    $ cargo run<br />
                                    <span className="text-emerald-400">Compiling codesensei v0.1.0...</span><br />
                                    <span className="text-emerald-400">Finished dev [unoptimized] target(s)</span><br />
                                    Running `target/debug/app`
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Medium Item: Real-time Feedback */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="col-span-1 md:col-span-4 lg:col-span-4 p-8 rounded-3xl bg-slate-900/40 border border-white/5 overflow-hidden group hover:border-blue-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0 group-hover:bg-blue-500/20 transition-colors">
                                <MessageSquare className="w-5 h-5 text-blue-400" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Instant Feedback</h3>
                                <p className="text-sm text-slate-400">Like a senior dev watching over your shoulder.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Medium Item: Personalized Paths */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="col-span-1 md:col-span-4 lg:col-span-4 p-8 rounded-3xl bg-slate-900/40 border border-white/5 overflow-hidden group hover:border-emerald-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                                <Target className="w-5 h-5 text-emerald-400" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Adaptive Learning</h3>
                                <p className="text-sm text-slate-400">Curriculum that adapts to your coding pace.</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Medium Item: Certification */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="col-span-1 md:col-span-4 lg:col-span-4 p-8 rounded-3xl bg-slate-900/40 border border-white/5 overflow-hidden group hover:border-pink-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-pink-500/10"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center shrink-0 group-hover:bg-pink-500/20 transition-colors">
                                <Award className="w-5 h-5 text-pink-400" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Verified Skills</h3>
                                <p className="text-sm text-slate-400">Earn certificates that actually mean something.</p>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Features;