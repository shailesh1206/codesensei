// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import { Mail, Lock, Loader2, ArrowRight, AlertCircle } from "lucide-react";
// import { useAuth } from "@/context/AuthContext";
// import api from "@/lib/api";
// import MFAVerify from "@/components/auth/MFAVerify";

// interface ApiError {
//     response?: {
//         data?: {
//             message?: string;
//         };
//     };
// }

// export default function LoginPage() {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [error, setError] = useState("");
//     const [isLoading, setIsLoading] = useState(false);
//     const [mfaRequired, setMfaRequired] = useState(false);
//     const [userId, setUserId] = useState("");
//     const { login } = useAuth();

//     const handleSubmit = async (e: React.FormEvent) => {
//         e.preventDefault();
//         setIsLoading(true);
//         setError("");

//         try {
//             const response = await api.post("/auth/login", { email, password });

//             if (response.data.mfaRequired) {
//                 setMfaRequired(true);
//                 setUserId(response.data.userId);
//                 setIsLoading(false);
//                 return;
//             }

//             if (response.data.accessToken) {
//                 login(response.data.accessToken, response.data.refreshToken, response.data.user);
//             }
//         } catch (err: unknown) {
//             const apiError = err as ApiError;
//             setError(apiError.response?.data?.message || "Invalid email or password");
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     const handleMfaSuccess = (data: any) => {
//         login(data.accessToken, data.refreshToken, data.user);
//     };

//     return (
//         <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
//             {/* Background Effects */}
//             <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
//             <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] opacity-30 pointer-events-none" />
//             <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px] opacity-30 pointer-events-none" />

//             <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5 }}
//                 className="w-full max-w-md relative z-10"
//             >
//                 <div className="text-center mb-8">
//                     <Link href="/" className="inline-block mb-4">
//                         <div className="h-10 w-10 bg-indigo-500/10 rounded-xl flex items-center justify-center border border-indigo-500/20 mx-auto">
//                             <span className="text-2xl">🥋</span>
//                         </div>
//                     </Link>
//                     <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
//                     <p className="text-slate-400">Sign in to continue your mastery</p>
//                 </div>

//                 <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
//                     <div className="relative my-6">
//                         <div className="absolute inset-0 flex items-center">
//                             <span className="w-full border-t border-white/10" />
//                         </div>
//                         <div className="relative flex justify-center text-xs uppercase">
//                             <span className="bg-black/40 px-2 text-white/50">Or continue with</span>
//                         </div>
//                     </div>

//                     <div className="grid grid-cols-2 gap-4 mb-6">
//                         <a
//                             href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/auth/google`}
//                             className="flex items-center justify-center px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
//                         >
//                             <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
//                                 <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
//                                 <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
//                                 <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26z" />
//                                 <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
//                             </svg>
//                             Google
//                         </a>
//                         <a
//                             href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/auth/github`}
//                             className="flex items-center justify-center px-4 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
//                         >
//                             <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
//                                 <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
//                             </svg>
//                             GitHub
//                         </a>
//                     </div>

//                     <form onSubmit={handleSubmit} className="space-y-6">

//                         {error && (
//                             <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-400 text-sm">
//                                 <AlertCircle className="w-4 h-4 shrink-0" />
//                                 <span>{error}</span>
//                             </div>
//                         )}

//                         <div className="space-y-2">
//                             <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
//                             <div className="relative group">
//                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                     <Mail className="h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
//                                 </div>
//                                 <input
//                                     type="email"
//                                     required
//                                     className="w-full pl-10 pr-4 py-3 bg-slate-950/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
//                                     placeholder="name@example.com"
//                                     value={email}
//                                     onChange={(e) => setEmail(e.target.value)}
//                                 />
//                             </div>
//                         </div>

//                         <div className="space-y-2">
//                             <div className="flex items-center justify-between">
//                                 <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
//                                 <Link href="#" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
//                                     Forgot password?
//                                 </Link>
//                             </div>
//                             <div className="relative group">
//                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//                                     <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
//                                 </div>
//                                 <input
//                                     type="password"
//                                     required
//                                     className="w-full pl-10 pr-4 py-3 bg-slate-950/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all"
//                                     placeholder="••••••••"
//                                     value={password}
//                                     onChange={(e) => setPassword(e.target.value)}
//                                 />
//                             </div>
//                         </div>

//                         <button
//                             type="submit"
//                             disabled={isLoading}
//                             className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
//                         >
//                             {isLoading ? (
//                                 <>
//                                     <Loader2 className="w-5 h-5 animate-spin" />
//                                     <span>Signing in...</span>
//                                 </>
//                             ) : (
//                                 <>
//                                     <span>Sign In</span>
//                                     <ArrowRight className="w-4 h-4" />
//                                 </>
//                             )}
//                         </button>
//                     </form>

//                     <div className="mt-8 pt-6 border-t border-slate-800 text-center">
//                         <p className="text-slate-400 text-sm">
//                             Don&apos;t have an account?{" "}
//                             <Link href="/signup" className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors">
//                                 Create free account
//                             </Link>
//                         </p>
//                     </div>
//                 </div>
//             </motion.div>
//         </div>
//     );
// }


"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    Mail,
    Lock,
    Loader2,
    ArrowRight,
    AlertCircle,
    Eye,
    EyeOff,
    Sparkles,
    ShieldCheck,
    Zap
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import MFAVerify from "@/components/auth/MFAVerify";

interface ApiError {
    response?: {
        data?: {
            message?: string;
        };
    };
}

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [mfaRequired, setMfaRequired] = useState(false);
    const [userId, setUserId] = useState("");
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const response = await api.post("/auth/login", { email, password });

            if (response.data.mfaRequired) {
                setMfaRequired(true);
                setUserId(response.data.userId);
                setIsLoading(false);
                return;
            }

            if (response.data.accessToken) {
                login(response.data.accessToken, response.data.refreshToken, response.data.user);
            }
        } catch (err: unknown) {
            const apiError = err as ApiError;
            setError(apiError.response?.data?.message || "Invalid email or password");
        } finally {
            setIsLoading(false);
        }
    };

    const handleMfaSuccess = (data: any) => {
        login(data.accessToken, data.refreshToken, data.user);
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Enhanced Background Effects */}
            <div className="absolute inset-0">
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />

                {/* Noise Texture */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

                {/* Gradient Orbs */}
                <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[120px] animate-pulse pointer-events-none" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[120px] animate-pulse animation-delay-2000 pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/10 rounded-full blur-[150px] pointer-events-none" />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950" />
            </div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="w-full max-w-md relative z-10"
            >
                {/* Logo & Header */}
                <motion.div variants={itemVariants} className="text-center mb-8">
                    <Link href="/" className="inline-block mb-6 group">
                        <motion.div
                            whileHover={{ scale: 1.05, rotate: 5 }}
                            whileTap={{ scale: 0.95 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-indigo-500/20 rounded-2xl blur-xl group-hover:bg-indigo-500/30 transition-all" />
                            <div className="relative h-16 w-16 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl flex items-center justify-center border border-indigo-500/20 shadow-2xl shadow-indigo-500/10 group-hover:border-indigo-500/40 transition-all">
                                <span className="text-3xl">🥋</span>
                                <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                </div>
                            </div>
                        </motion.div>
                    </Link>
                    <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">
                        Welcome Back
                    </h1>
                    <p className="text-slate-400 text-lg">Sign in to continue your coding journey</p>
                </motion.div>

                {/* Main Card */}
                <motion.div
                    variants={itemVariants}
                    className="relative"
                >
                    {/* Card Glow Effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-indigo-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-1000" />

                    <div className="relative bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/50">
                        {/* MFA Verification Modal */}
                        <AnimatePresence>
                            {mfaRequired && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="absolute inset-0 z-20 bg-slate-900/95 backdrop-blur-xl rounded-3xl p-8 flex items-center justify-center"
                                >
                                    <MFAVerify
                                        userId={userId}
                                        onSuccess={handleMfaSuccess}
                                        onCancel={() => setMfaRequired(false)}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Social Login Buttons */}
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <motion.a
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/auth/google`}
                                className="flex items-center justify-center px-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl hover:bg-slate-800 hover:border-white/20 transition-all group"
                            >
                                <svg className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                                <span className="text-white font-medium text-sm">Google</span>
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/auth/github`}
                                className="flex items-center justify-center px-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl hover:bg-slate-800 hover:border-white/20 transition-all group"
                            >
                                <svg className="w-5 h-5 mr-3 text-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                </svg>
                                <span className="text-white font-medium text-sm">GitHub</span>
                            </motion.a>
                        </div>

                        {/* Divider */}
                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10" />
                            </div>
                            <div className="relative flex justify-center">
                                <span className="bg-slate-900/60 px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Or continue with email
                                </span>
                            </div>
                        </div>

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10, height: 0 }}
                                        animate={{ opacity: 1, y: 0, height: "auto" }}
                                        exit={{ opacity: 0, y: -10, height: 0 }}
                                        className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 text-red-400 text-sm"
                                    >
                                        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                                        <span>{error}</span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Email Field */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                                    Email Address
                                    <span className="text-red-400">*</span>
                                </label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors duration-300" />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-950/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all duration-300 hover:border-slate-600"
                                        placeholder="name@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-indigo-500/5 pointer-events-none transition-all duration-500" />
                                </div>
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <label className="text-sm font-medium text-slate-300 ml-1 flex items-center gap-2">
                                        Password
                                        <span className="text-red-400">*</span>
                                    </label>
                                    <Link
                                        href="/forgot-password"
                                        className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1 group"
                                    >
                                        Forgot password?
                                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                                    </Link>
                                </div>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors duration-300" />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        className="w-full pl-12 pr-12 py-3.5 bg-slate-950/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all duration-300 hover:border-slate-600"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-slate-300 transition-colors"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-5 w-5" />
                                        ) : (
                                            <Eye className="h-5 w-5" />
                                        )}
                                    </button>
                                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 group-hover:from-indigo-500/5 group-hover:via-purple-500/5 group-hover:to-indigo-500/5 pointer-events-none transition-all duration-500" />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <motion.button
                                type="submit"
                                disabled={isLoading}
                                whileHover={{ scale: 1.01, y: -2 }}
                                whileTap={{ scale: 0.99 }}
                                className="w-full relative group overflow-hidden bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                <div className="relative flex items-center justify-center gap-2">
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            <span>Authenticating...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Sign In</span>
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </div>
                            </motion.button>
                        </form>

                        {/* Security Badge */}
                        <div className="mt-6 pt-6 border-t border-white/5">
                            <div className="flex items-center justify-center gap-4 text-xs text-slate-500">
                                <div className="flex items-center gap-1.5">
                                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                    <span>256-bit encryption</span>
                                </div>
                                <div className="w-px h-4 bg-slate-700" />
                                <div className="flex items-center gap-1.5">
                                    <Zap className="w-4 h-4 text-yellow-500" />
                                    <span>Secure SSO</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Sign Up Link */}
                <motion.div
                    variants={itemVariants}
                    className="mt-8 text-center"
                >
                    <p className="text-slate-400">
                        Don&apos;t have an account?{" "}
                        <Link
                            href="/signup"
                            className="text-indigo-400 font-semibold hover:text-indigo-300 transition-colors inline-flex items-center gap-1 group"
                        >
                            Create free account
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </p>
                </motion.div>

                {/* Trust Badges */}
                <motion.div
                    variants={itemVariants}
                    className="mt-12 flex items-center justify-center gap-8 opacity-50"
                >
                    <div className="flex items-center gap-2 text-slate-500 text-xs">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        SOC 2 Compliant
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-xs">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse animation-delay-500" />
                        GDPR Ready
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 text-xs">
                        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse animation-delay-1000" />
                        ISO 27001
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}