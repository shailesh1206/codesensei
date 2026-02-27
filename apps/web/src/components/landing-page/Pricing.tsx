// "use client";

// import { Check } from "lucide-react";
// import { motion } from "framer-motion";
// import { useState } from "react";
// import { cn } from "@/lib/utils";

// const plans = [
//     {
//         name: "Free",
//         description: "Perfect for getting started",
//         price: "$0",
//         period: "/month",
//         features: [
//             "Access to basic Python & JS tracks",
//             "5 AI code reviews per day",
//             "Community support",
//             "Basic sandbox environment"
//         ],
//         cta: "Start Free",
//         popular: false,
//     },
//     {
//         name: "Pro",
//         description: "For serious learners",
//         price: "$19",
//         period: "/month",
//         features: [
//             "Unlimited AI code reviews",
//             "All language tracks (20+)",
//             "System design modules",
//             "Career path certification",
//             "Priority support",
//             "Advanced sandbox with database"
//         ],
//         cta: "Go Pro",
//         popular: true,
//     },
//     {
//         name: "Team",
//         description: "For engineering teams",
//         price: "$49",
//         period: "/user/mo",
//         features: [
//             "Everything in Pro",
//             "Team progress dashboard",
//             "Custom learning paths",
//             "Code review assignments",
//             "SSO Integration",
//             "Dedicated success manager"
//         ],
//         cta: "Contact Sales",
//         popular: false,
//     },
// ];

// const Pricing = () => {
//     const [isAnnual, setIsAnnual] = useState(false);

//     return (
//         <section id="pricing" className="py-20 md:py-32 bg-slate-950 relative overflow-hidden">
//             <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-900/10 blur-[120px] rounded-full translate-y-1/2 pointer-events-none" />

//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//                 <div className="text-center mb-12">
//                     <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
//                         Simple, Transparent Pricing
//                     </h2>
//                     <p className="text-lg text-slate-400 mb-8">
//                         Invest in your career with plans designed for every stage of your journey.
//                     </p>

//                     <div className="flex items-center justify-center gap-4">
//                         <span className={cn("text-sm font-medium", !isAnnual ? "text-white" : "text-slate-500")}>Monthly</span>
//                         <button
//                             onClick={() => setIsAnnual(!isAnnual)}
//                             className="relative w-14 h-8 rounded-full bg-slate-800 transition-colors focus:outline-none"
//                         >
//                             <div
//                                 className={cn(
//                                     "absolute top-1 left-1 w-6 h-6 rounded-full bg-indigo-500 transition-transform",
//                                     isAnnual ? "translate-x-6" : "translate-x-0"
//                                 )}
//                             />
//                         </button>
//                         <span className={cn("text-sm font-medium", isAnnual ? "text-white" : "text-slate-500")}>
//                             Yearly <span className="text-indigo-400 text-xs ml-1">(Save 20%)</span>
//                         </span>
//                     </div>
//                 </div>

//                 <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//                     {plans.map((plan, index) => (
//                         <motion.div
//                             key={plan.name}
//                             initial={{ opacity: 0, y: 20 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true }}
//                             transition={{ delay: index * 0.1 }}
//                             className={cn(
//                                 "relative p-8 rounded-2xl border flex flex-col",
//                                 plan.popular
//                                     ? "bg-slate-900/80 border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-105 z-10"
//                                     : "bg-slate-950 border-slate-800 hover:border-slate-700"
//                             )}
//                         >
//                             {plan.popular && (
//                                 <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">
//                                     MOST POPULAR
//                                 </div>
//                             )}

//                             <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
//                             <p className="text-slate-400 text-sm mb-6">{plan.description}</p>

//                             <div className="mb-8">
//                                 <span className="text-4xl font-bold text-white">
//                                     {isAnnual && plan.price !== "$0"
//                                         ? `$${parseInt(plan.price.slice(1)) * 0.8 * 12}` /* Mock calculation for display */
//                                         : plan.price}
//                                 </span>
//                                 <span className="text-slate-500">{isAnnual && plan.price !== "$0" ? "/year" : plan.period}</span>
//                             </div>

//                             <ul className="space-y-4 mb-8 flex-1">
//                                 {plan.features.map((feature) => (
//                                     <li key={feature} className="flex items-start gap-3 text-slate-300 text-sm">
//                                         <Check className="w-5 h-5 text-indigo-500 shrink-0" />
//                                         <span>{feature}</span>
//                                     </li>
//                                 ))}
//                             </ul>

//                             <button className={cn(
//                                 "w-full py-3 rounded-lg font-bold transition-colors",
//                                 plan.popular
//                                     ? "bg-indigo-600 hover:bg-indigo-700 text-white"
//                                     : "bg-slate-800 hover:bg-slate-700 text-white"
//                             )}>
//                                 {plan.cta}
//                             </button>
//                         </motion.div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Pricing;


"use client";

import { Check, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

const plans = [
    {
        name: "Free",
        description: "Perfect for getting started",
        price: "$0",
        period: "/month",
        features: [
            "Access to basic Python & JS tracks",
            "5 AI code reviews per day",
            "Community support",
            "Basic sandbox environment"
        ],
        cta: "Start Free",
        popular: false,
    },
    {
        name: "Pro",
        description: "For serious learners",
        price: "$19",
        period: "/month",
        features: [
            "Unlimited AI code reviews",
            "All language tracks (20+)",
            "System design modules",
            "Career path certification",
            "Priority support",
            "Advanced sandbox with database"
        ],
        cta: "Go Pro",
        popular: true,
    },
    {
        name: "Team",
        description: "For engineering teams",
        price: "$49",
        period: "/user/mo",
        features: [
            "Everything in Pro",
            "Team progress dashboard",
            "Custom learning paths",
            "Code review assignments",
            "SSO Integration",
            "Dedicated success manager"
        ],
        cta: "Contact Sales",
        popular: false,
    },
];

const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(false);

    return (
        <section id="pricing" className="py-20 md:py-32 bg-slate-950 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-900/10 blur-[120px] rounded-full translate-y-1/2 pointer-events-none" />
            <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-violet-900/5 blur-[100px] rounded-full -translate-y-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/30 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Sparkles className="w-3 h-3" />
                            <span>Simple Pricing</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            Invest in Your Future
                        </h2>
                        <p className="text-lg text-slate-400 mb-8">
                            Choose the plan that fits your learning goals. Upgrade or downgrade anytime.
                        </p>

                        <div className="flex items-center justify-center gap-4 p-1 rounded-full bg-slate-900/50 border border-white/5 w-fit mx-auto">
                            <button
                                onClick={() => setIsAnnual(false)}
                                className={cn(
                                    "px-6 py-2 rounded-full text-sm font-medium transition-all",
                                    !isAnnual ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
                                )}
                            >
                                Monthly
                            </button>
                            <button
                                onClick={() => setIsAnnual(true)}
                                className={cn(
                                    "px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                                    isAnnual ? "bg-indigo-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
                                )}
                            >
                                Yearly
                                <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">Save 20%</span>
                            </button>
                        </div>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={cn(
                                "relative p-8 rounded-2xl border flex flex-col h-full transition-all duration-500",
                                plan.popular
                                    ? "bg-slate-900/80 border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-105 z-10"
                                    : "bg-slate-950 border-slate-800 hover:border-slate-700 hover:shadow-xl"
                            )}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                                    MOST POPULAR
                                </div>
                            )}

                            <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                            <p className="text-slate-400 text-sm mb-6">{plan.description}</p>

                            <div className="mb-8">
                                <span className="text-4xl font-bold text-white">
                                    {isAnnual && plan.price !== "$0"
                                        ? `$${Math.round(parseInt(plan.price.slice(1)) * 0.8 * 12)}`
                                        : plan.price}
                                </span>
                                <span className="text-slate-500 text-sm">{isAnnual && plan.price !== "$0" ? "/year" : plan.period}</span>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-3 text-slate-300 text-sm">
                                        <div className={cn(
                                            "w-5 h-5 rounded-full flex items-center justify-center shrink-0",
                                            plan.popular ? "bg-indigo-500/20" : "bg-slate-800"
                                        )}>
                                            <Check className={cn("w-3 h-3", plan.popular ? "text-indigo-400" : "text-slate-400")} />
                                        </div>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={cn(
                                "w-full py-3.5 rounded-xl font-bold transition-all duration-300",
                                plan.popular
                                    ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5"
                                    : "bg-slate-800 hover:bg-slate-700 text-white hover:-translate-y-0.5"
                            )}>
                                {plan.cta}
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;