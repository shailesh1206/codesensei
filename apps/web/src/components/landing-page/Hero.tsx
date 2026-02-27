// "use client";

// import Link from "next/link";
// import { ArrowRight, CheckCircle, Sparkles, Play, Zap } from "lucide-react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { useRef } from "react";
// import { BrowserMockup } from "@/components/layout/BrowserMockup";

// const Hero = () => {
//     const containerRef = useRef(null);
//     const { scrollY } = useScroll();
//     const y1 = useTransform(scrollY, [0, 500], [0, 100]);
//     const y2 = useTransform(scrollY, [0, 500], [0, -100]);

//     return (
//         <section ref={containerRef} className="relative min-h-[100vh] flex items-center justify-center pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-slate-950">

//             {/* Dynamic Background */}
//             <div className="absolute inset-0 w-full h-full bg-slate-950">
//                 <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
//                 <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

//                 {/* Animated Orbs */}
//                 <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] animate-blob mix-blend-screen opacity-50" />
//                 <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-screen opacity-50" />
//                 <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] animate-blob animation-delay-4000 mix-blend-screen opacity-50" />

//                 {/* Noise Overlay */}
//                 <div className="bg-noise" />
//             </div>

//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
//                 <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

//                     {/* Content Column */}
//                     <motion.div
//                         initial={{ opacity: 0, y: 30 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.8, ease: "easeOut" }}
//                         className="flex-1 text-center lg:text-left"
//                     >
//                         <motion.div
//                             initial={{ scale: 0.9, opacity: 0 }}
//                             animate={{ scale: 1, opacity: 1 }}
//                             transition={{ delay: 0.2 }}
//                             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-700/50 backdrop-blur-md text-indigo-300 text-xs font-medium mb-8 hover:border-indigo-500/30 transition-colors cursor-default"
//                         >
//                             <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
//                             <span>AI-Powered Mentorship v1.0 is Live</span>
//                         </motion.div>

//                         <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.1]">
//                             Master Coding, <br className="hidden md:block" />
//                             <span className="relative whitespace-nowrap">
//                                 <span className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 blur-2xl opacity-20"></span>
//                                 <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 animate-text-shimmer bg-[size:200%_auto]">
//                                     Not Just Syntax
//                                 </span>
//                             </span>
//                         </h1>

//                         <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
//                             Experience the future of developer education. Your personal AI mentor providing
//                             real-time code reviews, architectural advice, and career-focused learning paths.
//                         </p>

//                         <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
//                             <Link
//                                 href="/signup"
//                                 className="group relative w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-center transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
//                             >
//                                 Start Learning Free
//                                 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
//                             </Link>
//                             <button
//                                 className="group w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white font-semibold text-center transition-all hover:bg-slate-800 hover:border-slate-600 backdrop-blur-sm flex items-center justify-center gap-3"
//                             >
//                                 <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500/30 transition-colors">
//                                     <Play className="w-3 h-3 text-indigo-400 fill-indigo-400" />
//                                 </div>
//                                 See How It Works
//                             </button>
//                         </div>

//                         <div className="flex items-center justify-center lg:justify-start gap-8 text-slate-500 text-sm font-medium">
//                             <div className="flex items-center gap-2">
//                                 <div className="p-1 rounded-full bg-emerald-500/10">
//                                     <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
//                                 </div>
//                                 <span>No credit card required</span>
//                             </div>
//                             <div className="flex items-center gap-2">
//                                 <div className="p-1 rounded-full bg-emerald-500/10">
//                                     <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
//                                 </div>
//                                 <span>Free tier available</span>
//                             </div>
//                         </div>
//                     </motion.div>

//                     {/* Visual Column */}
//                     <motion.div
//                         style={{ y: y1 }}
//                         className="flex-1 w-full max-w-lg lg:max-w-none relative perspective-1000"
//                     >
//                         <motion.div
//                             initial={{ opacity: 0, rotateX: 10, y: 50 }}
//                             animate={{ opacity: 1, rotateX: 0, y: 0 }}
//                             transition={{ duration: 1, delay: 0.3, type: "spring", bounce: 0.4 }}
//                         >
//                             <BrowserMockup className="bg-slate-950/80 backdrop-blur-xl border-slate-800">
//                                 {/* IDE Mockup Content */}
//                                 <div className="flex h-[350px] md:h-[450px]">
//                                     {/* Sidebar */}
//                                     <div className="w-16 md:w-64 border-r border-slate-800 bg-slate-900/50 hidden md:flex flex-col">
//                                         <div className="p-4 border-b border-slate-800">
//                                             <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Explorer</div>
//                                         </div>
//                                         <div className="p-2 space-y-1">
//                                             <div className="flex items-center gap-2 px-3 py-2 bg-indigo-500/10 text-indigo-300 rounded-md text-sm font-medium border-l-2 border-indigo-500">
//                                                 <span className="text-indigo-400">auth.ts</span>
//                                             </div>
//                                             <div className="flex items-center gap-2 px-3 py-2 text-slate-500 text-sm font-medium hover:text-slate-300 transition-colors">
//                                                 <span>database.ts</span>
//                                             </div>
//                                             <div className="flex items-center gap-2 px-3 py-2 text-slate-500 text-sm font-medium hover:text-slate-300 transition-colors">
//                                                 <span>user.model.ts</span>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     {/* Code Area */}
//                                     <div className="flex-1 flex flex-col relative">
//                                         {/* Tabs */}
//                                         <div className="flex border-b border-slate-800 bg-slate-900/30">
//                                             <div className="px-6 py-2 bg-slate-950 border-r border-slate-800 border-t-2 border-t-indigo-500 text-white text-xs font-mono">auth.ts</div>
//                                             <div className="px-6 py-2 text-slate-500 border-r border-slate-800 text-xs font-mono hover:bg-slate-900/50 transition-colors">package.json</div>
//                                         </div>

//                                         {/* Editor */}
//                                         <div className="p-6 font-mono text-xs md:text-sm leading-relaxed relative flex-1 overflow-hidden">
//                                             <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />

//                                             <div className="flex gap-4 opacity-50">
//                                                 <span className="text-slate-600 w-6 text-right select-none">1</span>
//                                                 <span className="text-purple-400">import</span> <span className="text-white">{"{"} AI_Mentor {"}"}</span> <span className="text-purple-400">from</span> <span className="text-emerald-300">&apos;@codesensei/core&apos;</span>;
//                                             </div>
//                                             <div className="flex gap-4 mt-1">
//                                                 <span className="text-slate-600 w-6 text-right select-none">2</span>
//                                             </div>
//                                             <div className="flex gap-4 mt-1">
//                                                 <span className="text-slate-600 w-6 text-right select-none">3</span>
//                                                 <span className="text-purple-400">const</span> <span className="text-blue-400">userSession</span> <span className="text-white">=</span> <span className="text-purple-400">await</span> <span className="text-yellow-300">AI_Mentor</span>.<span className="text-blue-300">analyze</span>(<span className="text-white">code</span>);
//                                             </div>
//                                             <div className="flex gap-4 mt-1 relative">
//                                                 <span className="text-slate-600 w-6 text-right select-none">4</span>

//                                                 {/* Highlighted Line */}
//                                                 <div className="absolute left-0 right-[-24px] top-0 bottom-0 bg-indigo-500/10 border-l-2 border-indigo-500" />

//                                                 <span className="text-purple-400 relative z-10 pl-4">if</span> <span className="text-white relative z-10">(!</span><span className="text-orange-300 relative z-10">userSession</span>.<span className="text-indigo-300 relative z-10">isOptimized</span><span className="text-white relative z-10">) {"{"}</span>
//                                             </div>
//                                             <div className="flex gap-4 mt-1">
//                                                 <span className="text-slate-600 w-6 text-right select-none">5</span>
//                                                 <span className="pl-8 text-slate-400">{`// ⚡️ Performance warning detected`}</span>
//                                             </div>
//                                             <div className="flex gap-4 mt-1">
//                                                 <span className="text-slate-600 w-6 text-right select-none">6</span>
//                                                 <span className="pl-8 text-purple-400">return</span> <span className="text-yellow-300">AI_Mentor</span>.<span className="text-blue-300">suggestRefactor</span>(<span className="text-white">options</span>);
//                                             </div>
//                                             <div className="flex gap-4 mt-1">
//                                                 <span className="text-slate-600 w-6 text-right select-none">7</span>
//                                                 <span className="text-white">{"}"}</span>
//                                             </div>

//                                             {/* Floating AI Card */}
//                                             <motion.div
//                                                 initial={{ opacity: 0, y: 20 }}
//                                                 animate={{ opacity: 1, y: 0 }}
//                                                 transition={{ delay: 1.2, duration: 0.5 }}
//                                                 className="absolute bottom-6 right-6 left-6 md:left-auto md:w-64 p-3 rounded-lg bg-slate-800/90 border border-indigo-500/30 shadow-2xl backdrop-blur-md z-20"
//                                             >
//                                                 <div className="flex items-center gap-2 mb-2 pb-2 border-b border-indigo-500/10">
//                                                     <Zap className="w-3 h-3 text-yellow-400 fill-yellow-400" />
//                                                     <span className="text-[10px] font-bold text-white uppercase tracking-wider">AI Insight</span>
//                                                 </div>
//                                                 <p className="text-xs text-slate-300 leading-snug mb-2">
//                                                     This linear scan is inefficient for large datasets.
//                                                 </p>
//                                                 <button className="w-full py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold transition-colors">
//                                                     Apply O(1) Fix
//                                                 </button>
//                                             </motion.div>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </BrowserMockup>
//                         </motion.div>

//                         {/* Background Decorative Elements */}
//                         <motion.div
//                             style={{ y: y2 }}
//                             className="absolute -top-12 -right-12 p-6 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-2xl -z-10 hidden md:block"
//                         >
//                             <div className="flex items-center gap-3 mb-3">
//                                 <div className="p-2 rounded-lg bg-emerald-500/20">
//                                     <CheckCircle className="w-4 h-4 text-emerald-500" />
//                                 </div>
//                                 <div>
//                                     <div className="text-xs font-bold text-white">All Tests Passed</div>
//                                     <div className="text-[10px] text-slate-400">24/24 tests completed</div>
//                                 </div>
//                             </div>
//                             <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
//                                 <div className="w-full h-full bg-emerald-500" />
//                             </div>
//                         </motion.div>
//                     </motion.div>

//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Hero;


"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, Play, Zap } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BrowserMockup } from "@/components/layout/BrowserMockup";

const Hero = () => {
    const containerRef = useRef(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 100]);
    const y2 = useTransform(scrollY, [0, 500], [0, -100]);

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-slate-950">
            {/* Enhanced Dynamic Background */}
            <div className="absolute inset-0 w-full h-full bg-slate-950">
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

                {/* Noise texture overlay */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

                {/* Animated Orbs - Enhanced */}
                <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[120px] animate-pulse mix-blend-screen" />
                <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[100px] animate-pulse animation-delay-2000 mix-blend-screen" />
                <div className="absolute bottom-[-20%] left-[20%] w-[700px] h-[700px] bg-violet-600/10 rounded-full blur-[140px] animate-pulse animation-delay-4000 mix-blend-screen" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    {/* Content Column */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 backdrop-blur-md text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-8 hover:border-indigo-500/40 transition-colors cursor-default"
                        >
                            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                            <span>AI-Powered Mentorship v2.0</span>
                        </motion.div>

                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.1]">
                            Master Coding, <br className="hidden md:block" />
                            <span className="relative whitespace-nowrap">
                                <span className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 blur-2xl opacity-20"></span>
                                <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 animate-gradient-x bg-[size:200%_auto]">
                                    Not Just Syntax
                                </span>
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            Experience the future of developer education. Your personal AI mentor providing
                            real-time code reviews, architectural advice, and career-focused learning paths.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                            <Link
                                href="/signup"
                                className="group relative w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-center transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(79,70,229,0.3)] hover:shadow-[0_0_35px_rgba(79,70,229,0.5)] hover:-translate-y-0.5"
                            >
                                Start Learning Free
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                            <button
                                className="group w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white font-semibold text-center transition-all hover:bg-slate-800 hover:border-slate-600 backdrop-blur-sm flex items-center justify-center gap-3"
                            >
                                <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500/30 transition-colors">
                                    <Play className="w-3 h-3 text-indigo-400 fill-indigo-400" />
                                </div>
                                See How It Works
                            </button>
                        </div>

                        <div className="flex items-center justify-center lg:justify-start gap-8 text-slate-500 text-sm font-medium">
                            <div className="flex items-center gap-2">
                                <div className="p-1 rounded-full bg-emerald-500/10">
                                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                                </div>
                                <span>No credit card required</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="p-1 rounded-full bg-emerald-500/10">
                                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                                </div>
                                <span>Free tier available</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Visual Column */}
                    <motion.div
                        style={{ y: y1 }}
                        className="flex-1 w-full max-w-lg lg:max-w-none relative perspective-1000"
                    >
                        <motion.div
                            initial={{ opacity: 0, rotateX: 10, y: 50 }}
                            animate={{ opacity: 1, rotateX: 0, y: 0 }}
                            transition={{ duration: 1, delay: 0.3, type: "spring", bounce: 0.4 }}
                        >
                            <BrowserMockup className="bg-slate-950/80 backdrop-blur-xl border-slate-800 shadow-2xl shadow-indigo-500/5">
                                {/* IDE Mockup Content */}
                                <div className="flex h-[350px] md:h-[450px]">
                                    {/* Sidebar */}
                                    <div className="w-16 md:w-64 border-r border-slate-800 bg-slate-900/50 hidden md:flex flex-col">
                                        <div className="p-4 border-b border-slate-800">
                                            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Explorer</div>
                                        </div>
                                        <div className="p-2 space-y-1">
                                            <div className="flex items-center gap-2 px-3 py-2 bg-indigo-500/10 text-indigo-300 rounded-md text-sm font-medium border-l-2 border-indigo-500">
                                                <span className="text-indigo-400">auth.ts</span>
                                            </div>
                                            <div className="flex items-center gap-2 px-3 py-2 text-slate-500 text-sm font-medium hover:text-slate-300 transition-colors cursor-pointer">
                                                <span>database.ts</span>
                                            </div>
                                            <div className="flex items-center gap-2 px-3 py-2 text-slate-500 text-sm font-medium hover:text-slate-300 transition-colors cursor-pointer">
                                                <span>user.model.ts</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Code Area */}
                                    <div className="flex-1 flex flex-col relative">
                                        {/* Tabs */}
                                        <div className="flex border-b border-slate-800 bg-slate-900/30">
                                            <div className="px-6 py-2 bg-slate-950 border-r border-slate-800 border-t-2 border-t-indigo-500 text-white text-xs font-mono">auth.ts</div>
                                            <div className="px-6 py-2 text-slate-500 border-r border-slate-800 text-xs font-mono hover:bg-slate-900/50 transition-colors cursor-pointer">package.json</div>
                                        </div>

                                        {/* Editor */}
                                        <div className="p-6 font-mono text-xs md:text-sm leading-relaxed relative flex-1 overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />

                                            <div className="flex gap-4 opacity-50">
                                                <span className="text-slate-600 w-6 text-right select-none">1</span>
                                                <span className="text-purple-400">import</span> <span className="text-white">{"{"} AI_Mentor {"}"}</span> <span className="text-purple-400">from</span> <span className="text-emerald-300">&apos;@codesensei/core&apos;</span>;
                                            </div>
                                            <div className="flex gap-4 mt-1">
                                                <span className="text-slate-600 w-6 text-right select-none">2</span>
                                            </div>
                                            <div className="flex gap-4 mt-1">
                                                <span className="text-slate-600 w-6 text-right select-none">3</span>
                                                <span className="text-purple-400">const</span> <span className="text-blue-400">userSession</span> <span className="text-white">=</span> <span className="text-purple-400">await</span> <span className="text-yellow-300">AI_Mentor</span>.<span className="text-blue-300">analyze</span>(<span className="text-white">code</span>);
                                            </div>
                                            <div className="flex gap-4 mt-1 relative">
                                                <span className="text-slate-600 w-6 text-right select-none">4</span>

                                                {/* Highlighted Line */}
                                                <div className="absolute left-0 right-[-24px] top-0 bottom-0 bg-indigo-500/10 border-l-2 border-indigo-500" />

                                                <span className="text-purple-400 relative z-10 pl-4">if</span> <span className="text-white relative z-10">(!</span><span className="text-orange-300 relative z-10">userSession</span>.<span className="text-indigo-300 relative z-10">isOptimized</span><span className="text-white relative z-10">) {"{"}</span>
                                            </div>
                                            <div className="flex gap-4 mt-1">
                                                <span className="text-slate-600 w-6 text-right select-none">5</span>
                                                <span className="pl-8 text-slate-400">{`// ⚡️ Performance warning detected`}</span>
                                            </div>
                                            <div className="flex gap-4 mt-1">
                                                <span className="text-slate-600 w-6 text-right select-none">6</span>
                                                <span className="pl-8 text-purple-400">return</span> <span className="text-yellow-300">AI_Mentor</span>.<span className="text-blue-300">suggestRefactor</span>(<span className="text-white">options</span>);
                                            </div>
                                            <div className="flex gap-4 mt-1">
                                                <span className="text-slate-600 w-6 text-right select-none">7</span>
                                                <span className="text-white">{"}"}</span>
                                            </div>

                                            {/* Floating AI Card */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                transition={{ delay: 1.2, duration: 0.5 }}
                                                className="absolute bottom-6 right-6 left-6 md:left-auto md:w-72 p-4 rounded-xl bg-slate-800/95 border border-indigo-500/30 shadow-2xl backdrop-blur-md z-20"
                                            >
                                                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-indigo-500/10">
                                                    <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                                    <span className="text-xs font-bold text-white uppercase tracking-wider">AI Insight</span>
                                                </div>
                                                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                                                    This linear scan is inefficient for large datasets. Consider using a HashMap for O(1) lookups.
                                                </p>
                                                <button className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center justify-center gap-2">
                                                    Apply O(1) Fix
                                                    <ArrowRight className="w-3 h-3" />
                                                </button>
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>
                            </BrowserMockup>
                        </motion.div>

                        {/* Background Decorative Elements */}
                        <motion.div
                            style={{ y: y2 }}
                            className="absolute -top-12 -right-12 p-6 rounded-2xl bg-slate-900/90 border border-white/10 backdrop-blur-xl shadow-2xl -z-10 hidden md:block"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 rounded-lg bg-emerald-500/20">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-white">All Tests Passed</div>
                                    <div className="text-[10px] text-slate-400">24/24 tests completed</div>
                                </div>
                            </div>
                            <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <div className="w-full h-full bg-emerald-500" />
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;