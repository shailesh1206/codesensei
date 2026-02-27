// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { Menu, X, Code2 } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import { cn } from "@/lib/utils";

// const Navbar = () => {
//     const [isOpen, setIsOpen] = useState(false);
//     const [scrolled, setScrolled] = useState(false);

//     useEffect(() => {
//         const handleScroll = () => {
//             setScrolled(window.scrollY > 20);
//         };
//         window.addEventListener("scroll", handleScroll);
//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     const navLinks = [
//         { name: "Features", href: "#features" },
//         { name: "How It Works", href: "#how-it-works" },
//         { name: "Pricing", href: "#pricing" },
//     ];

//     return (
//         <nav
//             className={cn(
//                 "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
//                 scrolled ? "glass-nav py-3" : "bg-transparent py-5"
//             )}
//         >
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="flex items-center justify-between">
//                     <div className="flex-shrink-0">
//                         <Link href="/" className="flex items-center gap-2 group">
//                             <div className="bg-indigo-600/20 p-2 rounded-lg group-hover:bg-indigo-600/30 transition-colors">
//                                 <Code2 className="h-6 w-6 text-indigo-500" />
//                             </div>
//                             <span className="font-bold text-xl tracking-tight text-white group-hover:text-indigo-200 transition-colors">CodeSensei</span>
//                         </Link>
//                     </div>

//                     <div className="hidden md:block">
//                         <div className="ml-10 flex items-center space-x-8">
//                             {navLinks.map((link) => (
//                                 <Link
//                                     key={link.name}
//                                     href={link.href}
//                                     className="text-slate-300 hover:text-white text-sm font-medium transition-colors relative group"
//                                 >
//                                     {link.name}
//                                     <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all group-hover:w-full" />
//                                 </Link>
//                             ))}
//                         </div>
//                     </div>

//                     <div className="hidden md:block">
//                         <div className="flex items-center gap-4">
//                             <Link href="/login" className="text-slate-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
//                                 Log In
//                             </Link>
//                             <Link
//                                 href="/signup"
//                                 className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] hover:-translate-y-0.5"
//                             >
//                                 Get Started
//                             </Link>
//                         </div>
//                     </div>

//                     <div className="-mr-2 flex md:hidden">
//                         <button
//                             onClick={() => setIsOpen(!isOpen)}
//                             className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
//                         >
//                             <span className="sr-only">Open main menu</span>
//                             {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             <AnimatePresence>
//                 {isOpen && (
//                     <motion.div
//                         initial={{ opacity: 0, height: 0 }}
//                         animate={{ opacity: 1, height: "auto" }}
//                         exit={{ opacity: 0, height: 0 }}
//                         className="md:hidden glass-nav border-t border-slate-700/50 overflow-hidden"
//                     >
//                         <div className="px-4 pt-4 pb-6 space-y-2">
//                             {navLinks.map((link) => (
//                                 <Link
//                                     key={link.name}
//                                     href={link.href}
//                                     className="text-slate-300 hover:text-white block px-3 py-3 rounded-lg text-base font-medium hover:bg-slate-800/50"
//                                     onClick={() => setIsOpen(false)}
//                                 >
//                                     {link.name}
//                                 </Link>
//                             ))}
//                             <div className="pt-6 border-t border-slate-700/50 mt-4 flex flex-col gap-3">
//                                 <Link
//                                     href="/login"
//                                     className="block w-full text-center px-3 py-3 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800/50"
//                                     onClick={() => setIsOpen(false)}
//                                 >
//                                     Log In
//                                 </Link>
//                                 <Link
//                                     href="/signup"
//                                     className="block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg text-base font-bold transition-colors shadow-lg shadow-indigo-500/20"
//                                     onClick={() => setIsOpen(false)}
//                                 >
//                                     Get Started
//                                 </Link>
//                             </div>
//                         </div>
//                     </motion.div>
//                 )}
//             </AnimatePresence>
//         </nav>
//     );
// };

// export default Navbar;



"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Code2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Features", href: "#features" },
        { name: "How It Works", href: "#solution" },
        { name: "Pricing", href: "#pricing" },
    ];

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
                scrolled ? "bg-slate-950/80 backdrop-blur-xl border-b border-white/5 py-3" : "bg-transparent py-5"
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <div className="flex-shrink-0">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="bg-indigo-600/20 p-2 rounded-xl group-hover:bg-indigo-600/30 transition-all duration-300">
                                <Code2 className="h-6 w-6 text-indigo-500" />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-white group-hover:text-indigo-200 transition-colors">CodeSensei</span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-slate-300 hover:text-white text-sm font-medium transition-colors relative group py-2"
                                >
                                    {link.name}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full rounded-full" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:block">
                        <div className="flex items-center gap-4">
                            <Link href="/login" className="text-slate-300 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/5">
                                Log In
                            </Link>
                            <Link
                                href="/signup"
                                className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:-translate-y-0.5 flex items-center gap-2"
                            >
                                <Sparkles className="w-4 h-4" />
                                Get Started
                            </Link>
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 focus:outline-none transition-colors"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-white/5 overflow-hidden"
                    >
                        <div className="px-4 pt-4 pb-6 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-slate-300 hover:text-white block px-4 py-3 rounded-xl text-base font-medium hover:bg-white/5 transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4 border-t border-white/5 mt-4 flex flex-col gap-3">
                                <Link
                                    href="/login"
                                    className="block w-full text-center px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Log In
                                </Link>
                                <Link
                                    href="/signup"
                                    className="block w-full text-center bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-3 rounded-xl text-base font-bold transition-colors shadow-lg shadow-indigo-500/20"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Get Started Free
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;