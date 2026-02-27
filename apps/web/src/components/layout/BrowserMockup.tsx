// "use client";

// import { cn } from "@/lib/utils";


// interface BrowserMockupProps {
//     children: React.ReactNode;
//     className?: string;
//     url?: string;
// }

// export const BrowserMockup = ({ children, className, url = "codesensei.ai" }: BrowserMockupProps) => {
//     return (
//         <div className={cn("relative rounded-xl bg-slate-900 border border-slate-700/50 shadow-2xl overflow-hidden", className)}>
//             {/* Window Controls & Bar */}
//             <div className="flex items-center gap-4 px-4 py-3 bg-slate-900 border-b border-slate-800">
//                 <div className="flex gap-2">
//                     <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-600/50" />
//                     <div className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-600/50" />
//                     <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/50" />
//                 </div>

//                 {/* Address Bar */}
//                 <div className="flex-1 flex justify-center">
//                     <div className="bg-slate-800/50 rounded-md px-3 py-1 text-xs text-slate-500 font-mono flex items-center gap-2 min-w-[150px] justify-center border border-slate-700/30">
//                         <span className="w-2 h-2 rounded-full bg-slate-600"></span>
//                         {url}
//                     </div>
//                 </div>

//                 <div className="w-12" /> {/* Spacer for balance */}
//             </div>

//             {/* Content Area */}
//             <div className="relative bg-slate-950">
//                 {children}

//                 {/* Glass Reflection Overlay */}
//                 <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
//             </div>
//         </div>
//     );
// };


"use client";

import { cn } from "@/lib/utils";

interface BrowserMockupProps {
    children: React.ReactNode;
    className?: string;
    url?: string;
}

export const BrowserMockup = ({ children, className, url = "app.codesensei.ai" }: BrowserMockupProps) => {
    return (
        <div className={cn("relative rounded-2xl bg-slate-900 border border-slate-700/50 shadow-2xl overflow-hidden", className)}>
            {/* Window Controls & Bar */}
            <div className="flex items-center gap-4 px-4 py-3 bg-slate-900 border-b border-slate-800">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80 border border-red-600/50 hover:bg-red-500 transition-colors" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80 border border-yellow-600/50 hover:bg-yellow-500 transition-colors" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/50 hover:bg-emerald-500 transition-colors" />
                </div>

                {/* Address Bar */}
                <div className="flex-1 flex justify-center">
                    <div className="bg-slate-800/50 rounded-lg px-4 py-1.5 text-xs text-slate-400 font-mono flex items-center gap-2 min-w-[180px] justify-center border border-slate-700/30 hover:border-slate-600/50 transition-colors">
                        <svg className="w-3 h-3 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        {url}
                    </div>
                </div>

                <div className="w-12" /> {/* Spacer for balance */}
            </div>

            {/* Content Area */}
            <div className="relative bg-slate-950">
                {children}

                {/* Glass Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] to-transparent pointer-events-none" />
            </div>
        </div>
    );
};