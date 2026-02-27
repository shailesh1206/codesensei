"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export interface MentorAvatarProps {
    isSpeaking?: boolean;
    isThinking?: boolean;
    className?: string;
}

export default function MentorAvatar({ isSpeaking, isThinking, className }: MentorAvatarProps) {
    const [blink, setBlink] = useState(false);

    // Micro-animation: Random blinking
    useEffect(() => {
        const triggerBlink = () => {
            setBlink(true);
            setTimeout(() => setBlink(false), 150);
            setTimeout(triggerBlink, Math.random() * 4000 + 2000);
        };
        const timer = setTimeout(triggerBlink, 3000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`relative ${className}`}>
            {/* Ambient Aura */}
            <motion.div
                className="absolute inset-0 bg-indigo-500/10 rounded-full blur-2xl"
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="relative w-full h-full flex items-center justify-center"
                animate={{
                    y: [0, -4, 0],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                {/* Simplified Vector Mentor Avatar (Face/Shoulders) */}
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
                    {/* Shoulders */}
                    <path d="M20 90 Q50 80 80 90 L80 100 L20 100 Z" fill="#312E81" />

                    {/* Neck */}
                    <rect x="42" y="70" width="16" height="15" fill="#FDE68A" />

                    {/* Face Shape */}
                    <path d="M35 30 Q50 15 65 30 L65 70 Q50 85 35 70 Z" fill="#FDE68A" />

                    {/* Hair/Cap (Professional look) */}
                    <path d="M35 30 Q50 10 65 30 Q65 20 35 20 Z" fill="#1E1B4B" />

                    {/* Eyes */}
                    <g transform="translate(45, 45)">
                        {!blink ? (
                            <circle cx="0" cy="0" r="2.5" fill="#1E1B4B" />
                        ) : (
                            <rect x="-2.5" y="-0.5" width="5" height="1.5" rx="1" fill="#1E1B4B" />
                        )}
                    </g>
                    <g transform="translate(55, 45)">
                        {!blink ? (
                            <circle cx="0" cy="0" r="2.5" fill="#1E1B4B" />
                        ) : (
                            <rect x="-2.5" y="-0.5" width="5" height="1.5" rx="1" fill="#1E1B4B" />
                        )}
                    </g>

                    {/* Mouth (Speaking animation) */}
                    <motion.path
                        d="M45 65 Q50 68 55 65"
                        stroke="#1E1B4B"
                        strokeWidth="1.5"
                        fill="none"
                        animate={isSpeaking ? {
                            d: ["M45 65 Q50 68 55 65", "M45 65 Q50 72 55 65", "M45 65 Q50 68 55 65"]
                        } : {}}
                        transition={{
                            duration: 0.2,
                            repeat: Infinity
                        }}
                    />
                </svg>

                {/* Thinking Indicator */}
                {isThinking && (
                    <motion.div
                        className="absolute -top-4 -right-2 flex gap-1"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                        <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
}
