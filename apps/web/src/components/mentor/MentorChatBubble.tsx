"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export interface MentorChatBubbleProps {
    message: string;
    onComplete?: () => void;
}

export default function MentorChatBubble({ message, onComplete }: MentorChatBubbleProps) {
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        setDisplayedText("");
        let i = 0;
        const interval = setInterval(() => {
            setDisplayedText((prev) => prev + message[i]);
            i++;
            if (i >= message.length) {
                clearInterval(interval);
                onComplete?.();
            }
        }, 30); // Speed of typing

        return () => clearInterval(interval);
    }, [message, onComplete]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-slate-900/90 backdrop-blur-xl border border-white/10 p-6 rounded-3xl rounded-bl-none shadow-2xl max-w-md relative"
        >
            {/* Accent Corner */}
            <div className="absolute bottom-0 left-0 -translate-x-full h-8 w-8 overflow-hidden">
                <div className="absolute top-0 right-0 h-full w-full bg-slate-900/90 [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
            </div>

            <p className="text-white text-lg leading-relaxed font-medium">
                {displayedText}
                <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="inline-block w-1 h-5 bg-indigo-400 ml-1 translate-y-1"
                />
            </p>
        </motion.div>
    );
}
