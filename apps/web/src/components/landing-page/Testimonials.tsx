// "use client";

// import { Star } from "lucide-react";
// import { motion } from "framer-motion";

// const testimonials = [
//     {
//         content: "CodeSensei helped me crack my dream job at a FAANG company. The system design module specifically is a game-changer.",
//         author: "Sarah J.",
//         role: "Senior Frontend Engineer",
//         rating: 5,
//     },
//     {
//         content: "The AI feedback is incredibly accurate. It feels like having a senior engineer reviewing my code 24/7. Worth every penny.",
//         author: "Michael C.",
//         role: "Full Stack Developer",
//         rating: 5,
//     },
//     {
//         content: "I was stuck in tutorial hell for months. CodeSensei's project-based roadmap finally gave me the confidence to build on my own.",
//         author: "Alex T.",
//         role: "Self-Taught Developer",
//         rating: 5,
//     },
// ];

// const Testimonials = () => {
//     return (
//         <section className="py-20 md:py-32 bg-slate-950 border-t border-slate-900">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="text-center mb-16">
//                     <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
//                         Loved by Developers
//                     </h2>
//                     <p className="text-lg text-slate-400">
//                         Join thousands of developers who are accelerating their careers with CodeSensei.
//                     </p>
//                 </div>

//                 <div className="grid md:grid-cols-3 gap-8">
//                     {testimonials.map((testimonial, index) => (
//                         <motion.div
//                             key={index}
//                             initial={{ opacity: 0, y: 20 }}
//                             whileInView={{ opacity: 1, y: 0 }}
//                             viewport={{ once: true }}
//                             transition={{ delay: index * 0.1 }}
//                             className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors"
//                         >
//                             <div className="flex gap-1 mb-4">
//                                 {[...Array(testimonial.rating)].map((_, i) => (
//                                     <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
//                                 ))}
//                             </div>
//                             <p className="text-slate-300 mb-6 italic">&quot;{testimonial.content}&quot;</p>
//                             <div className="flex items-center gap-4">
//                                 <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
//                                     {testimonial.author[0]}
//                                 </div>
//                                 <div>
//                                     <div className="text-white font-semibold">{testimonial.author}</div>
//                                     <div className="text-xs text-slate-500">{testimonial.role}</div>
//                                 </div>
//                             </div>
//                         </motion.div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Testimonials;


"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
    {
        content: "CodeSensei helped me crack my dream job at a FAANG company. The system design module specifically is a game-changer.",
        author: "Sarah J.",
        role: "Senior Frontend Engineer",
        rating: 5,
    },
    {
        content: "The AI feedback is incredibly accurate. It feels like having a senior engineer reviewing my code 24/7. Worth every penny.",
        author: "Michael C.",
        role: "Full Stack Developer",
        rating: 5,
    },
    {
        content: "I was stuck in tutorial hell for months. CodeSensei's project-based roadmap finally gave me the confidence to build on my own.",
        author: "Alex T.",
        role: "Self-Taught Developer",
        rating: 5,
    },
];

const Testimonials = () => {
    return (
        <section className="py-20 md:py-32 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
            {/* Background */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-900/5 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                            Loved by Developers
                        </h2>
                        <p className="text-lg text-slate-400">
                            Join thousands of developers who are accelerating their careers with CodeSensei.
                        </p>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="group relative p-8 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-indigo-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-indigo-500/5"
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Quote className="w-12 h-12 text-indigo-400" />
                            </div>

                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            <p className="text-slate-300 mb-6 italic leading-relaxed relative z-10">
                                &quot;{testimonial.content}&quot;
                            </p>

                            <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-indigo-400 font-bold text-lg border border-indigo-500/20">
                                    {testimonial.author[0]}
                                </div>
                                <div>
                                    <div className="text-white font-semibold">{testimonial.author}</div>
                                    <div className="text-xs text-slate-500">{testimonial.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;