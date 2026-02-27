// import Link from "next/link";
// import { Code2, Github, Twitter, Linkedin } from "lucide-react";

// const Footer = () => {
//     return (
//         <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
//                     <div className="col-span-1 md:col-span-1">
//                         <Link href="/" className="flex items-center gap-2 mb-4">
//                             <Code2 className="h-8 w-8 text-indigo-500" />
//                             <span className="font-bold text-xl text-white">CodeSensei</span>
//                         </Link>
//                         <p className="text-slate-400 text-sm leading-relaxed mb-6">
//                             Your AI-powered mentor for mastering code. Get personalized feedback, real-time reviews, and accelerated growth.
//                         </p>
//                         <div className="flex space-x-4">
//                             <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">
//                                 <Twitter className="h-5 w-5" />
//                             </a>
//                             <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">
//                                 <Github className="h-5 w-5" />
//                             </a>
//                             <a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">
//                                 <Linkedin className="h-5 w-5" />
//                             </a>
//                         </div>
//                     </div>

//                     <div>
//                         <h3 className="text-white font-semibold mb-4">Product</h3>
//                         <ul className="space-y-2">
//                             <li><Link href="#features" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Features</Link></li>
//                             <li><Link href="#pricing" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Pricing</Link></li>
//                             <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Live Demo</Link></li>
//                             <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Roadmap</Link></li>
//                         </ul>
//                     </div>

//                     <div>
//                         <h3 className="text-white font-semibold mb-4">Resources</h3>
//                         <ul className="space-y-2">
//                             <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Documentation</Link></li>
//                             <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Blog</Link></li>
//                             <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Community</Link></li>
//                             <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors">Help Center</Link></li>
//                         </ul>
//                     </div>

//                     <div>
//                         <h3 className="text-white font-semibold mb-4">Stay Contextual</h3>
//                         <p className="text-slate-400 text-sm mb-4">Subscribe to our newsletter for the latest AI coding tips.</p>
//                         <form className="flex flex-col gap-2">
//                             <input
//                                 type="email"
//                                 placeholder="Enter your email"
//                                 className="bg-slate-900 border border-slate-700 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
//                             />
//                             <button
//                                 type="submit"
//                                 className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
//                             >
//                                 Subscribe
//                             </button>
//                         </form>
//                     </div>
//                 </div>

//                 <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
//                     <p className="text-slate-500 text-sm">
//                         © {new Date().getFullYear()} CodeSensei. All rights reserved.
//                     </p>
//                     <div className="flex items-center gap-6">
//                         <Link href="#" className="text-slate-500 hover:text-slate-300 text-sm">Privacy Policy</Link>
//                         <Link href="#" className="text-slate-500 hover:text-slate-300 text-sm">Terms of Service</Link>
//                     </div>
//                 </div>
//             </div>
//         </footer>
//     );
// };

// export default Footer;


import Link from "next/link";
import { Code2, Github, Twitter, Linkedin, Mail, MapPin } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-slate-950 border-t border-slate-800/50 pt-16 pb-8 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-950/10 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <div className="bg-indigo-600/20 p-1.5 rounded-lg group-hover:bg-indigo-600/30 transition-colors">
                                <Code2 className="h-6 w-6 text-indigo-500" />
                            </div>
                            <span className="font-bold text-xl text-white">CodeSensei</span>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            Your AI-powered mentor for mastering code. Get personalized feedback, real-time reviews, and accelerated growth.
                        </p>
                        <div className="flex space-x-3">
                            <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 hover:bg-slate-800 transition-all">
                                <Twitter className="h-4 w-4" />
                            </a>
                            <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 hover:bg-slate-800 transition-all">
                                <Github className="h-4 w-4" />
                            </a>
                            <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/30 hover:bg-slate-800 transition-all">
                                <Linkedin className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Product</h3>
                        <ul className="space-y-3">
                            <li><Link href="#features" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors inline-flex items-center gap-2 group">Features <span className="w-0 group-hover:w-2 h-px bg-indigo-400 transition-all" /></Link></li>
                            <li><Link href="#pricing" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors inline-flex items-center gap-2 group">Pricing <span className="w-0 group-hover:w-2 h-px bg-indigo-400 transition-all" /></Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors inline-flex items-center gap-2 group">Live Demo <span className="w-0 group-hover:w-2 h-px bg-indigo-400 transition-all" /></Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors inline-flex items-center gap-2 group">Roadmap <span className="w-0 group-hover:w-2 h-px bg-indigo-400 transition-all" /></Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Resources</h3>
                        <ul className="space-y-3">
                            <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors inline-flex items-center gap-2 group">Documentation <span className="w-0 group-hover:w-2 h-px bg-indigo-400 transition-all" /></Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors inline-flex items-center gap-2 group">Blog <span className="w-0 group-hover:w-2 h-px bg-indigo-400 transition-all" /></Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors inline-flex items-center gap-2 group">Community <span className="w-0 group-hover:w-2 h-px bg-indigo-400 transition-all" /></Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-indigo-400 text-sm transition-colors inline-flex items-center gap-2 group">Help Center <span className="w-0 group-hover:w-2 h-px bg-indigo-400 transition-all" /></Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Stay Updated</h3>
                        <p className="text-slate-400 text-sm mb-4">Subscribe to our newsletter for the latest AI coding tips.</p>
                        <form className="flex flex-col gap-2">
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-slate-900 border border-slate-800 text-white pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 text-sm transition-all placeholder:text-slate-600"
                                />
                            </div>
                            <button
                                type="submit"
                                className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-all hover:shadow-lg hover:shadow-indigo-500/25"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} CodeSensei. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Privacy Policy</Link>
                        <Link href="#" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;