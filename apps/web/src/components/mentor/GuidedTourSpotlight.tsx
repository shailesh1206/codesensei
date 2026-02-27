"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback } from "react";

export interface GuidedTourSpotlightProps {
    targetSelector?: string;
    isActive: boolean;
}

export default function GuidedTourSpotlight({ targetSelector, isActive }: GuidedTourSpotlightProps) {
    const [spotlightRect, setSpotlightRect] = useState<{ top: number; left: number; width: number; height: number } | null>(null);

    const updateSpotlight = useCallback(() => {
        if (!targetSelector) {
            setSpotlightRect(null);
            return;
        }

        const element = document.querySelector(targetSelector);
        if (element) {
            const rect = element.getBoundingClientRect();
            setSpotlightRect({
                top: rect.top,
                left: rect.left,
                width: rect.width,
                height: rect.height,
            });

            // Scroll element into view if needed
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            setSpotlightRect(null);
        }
    }, [targetSelector]);

    useEffect(() => {
        if (isActive) {
            updateSpotlight();
            window.addEventListener('resize', updateSpotlight);
            window.addEventListener('scroll', updateSpotlight);

            // Re-check periodically in case of dynamic layout changes
            const interval = setInterval(updateSpotlight, 500);

            return () => {
                window.removeEventListener('resize', updateSpotlight);
                window.removeEventListener('scroll', updateSpotlight);
                clearInterval(interval);
            };
        }
    }, [isActive, updateSpotlight]);

    if (!isActive) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 z-[150] pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                {/* SVG Overlay with a hole */}
                <svg width="100%" height="100%" className="absolute inset-0">
                    <defs>
                        <mask id="spotlight-mask">
                            <rect width="100%" height="100%" fill="white" />
                            {spotlightRect && (
                                <motion.rect
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{
                                        x: spotlightRect.left - 10,
                                        y: spotlightRect.top - 10,
                                        width: spotlightRect.width + 20,
                                        height: spotlightRect.height + 20,
                                        opacity: 1,
                                        scale: 1,
                                    }}
                                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                                    rx="16"
                                    fill="black"
                                />
                            )}
                        </mask>
                    </defs>
                    <rect width="100%" height="100%" fill="rgba(2, 6, 23, 0.85)" mask="url(#spotlight-mask)" className="backdrop-blur-[2px]" />

                    {/* Animated Border around spotlight */}
                    {spotlightRect && (
                        <motion.rect
                            initial={{ opacity: 0 }}
                            className="stroke-indigo-500 fill-none"
                            strokeWidth="2"
                            strokeDasharray="8 4"
                            rx="16"
                            animate={{
                                x: spotlightRect.left - 10,
                                y: spotlightRect.top - 10,
                                width: spotlightRect.width + 20,
                                height: spotlightRect.height + 20,
                                opacity: 1,
                                strokeDashoffset: [0, -12],
                            }}
                            transition={{
                                strokeDashoffset: {
                                    duration: 1,
                                    repeat: Infinity,
                                    ease: "linear"
                                },
                                default: { type: "spring", stiffness: 100, damping: 20 }
                            }}
                        />
                    )}
                </svg>
            </motion.div>
        </AnimatePresence>
    );
}
