"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, ChevronRight, User as UserIcon, Sparkles } from "lucide-react";
import MentorAvatar from "./MentorAvatar";
import MentorChatBubble from "./MentorChatBubble";
import GuidedTourSpotlight from "./GuidedTourSpotlight";
import axios from "axios";

const AI_SERVICE_URL = "http://localhost:8001";

export default function AIMentor() {
    const [isOpen, setIsOpen] = useState(false);
    const [steps, setSteps] = useState<any[]>([]);
    const [currentStepIndex, setCurrentStepIndex] = useState(-1);
    const [isThinking, setIsThinking] = useState(false);
    const [onboardingComplete, setOnboardingComplete] = useState(false);

    // Load onboarding steps from AI service
    useEffect(() => {
        const fetchSteps = async () => {
            try {
                const response = await axios.get(`${AI_SERVICE_URL}/mentor/onboarding/steps`);
                setSteps(response.data);

                // Check if already completed (using localStorage for demo)
                const completed = localStorage.getItem("onboarding_complete");
                if (!completed) {
                    setTimeout(() => {
                        setIsOpen(true);
                        setCurrentStepIndex(0);
                    }, 2000);
                }
            } catch (error) {
                console.error("Failed to fetch onboarding steps:", error);
            }
        };
        fetchSteps();
    }, []);

    const handleNext = () => {
        if (currentStepIndex < steps.length - 1) {
            setCurrentStepIndex(currentStepIndex + 1);
        } else {
            handleComplete();
        }
    };

    const handleComplete = () => {
        setOnboardingComplete(true);
        localStorage.setItem("onboarding_complete", "true");
        setTimeout(() => setIsOpen(false), 3000);
    };

    const currentStep = steps[currentStepIndex];

    return (
        <>
            {/* Floating Toggle Button */}
            <motion.button
                id="mentor-toggle"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-8 right-8 z-[200] bg-indigo-600 text-white p-4 rounded-full shadow-2xl shadow-indigo-600/40 flex items-center gap-2 group border border-indigo-500/20"
            >
                <div className="relative">
                    <Sparkles className="w-6 h-6" />
                    <motion.div
                        className="absolute inset-0 bg-white rounded-full"
                        animate={{ opacity: [0, 0.4, 0], scale: [1, 1.5, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </div>
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-bold whitespace-nowrap px-0 group-hover:px-2">
                    Talk to Sensei
                </span>
            </motion.button>

            {/* Guided Tour Spotlight */}
            <GuidedTourSpotlight
                isActive={isOpen && !!currentStep?.spotlight_target}
                targetSelector={currentStep?.spotlight_target}
            />

            {/* Mentor Interaction Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[180] pointer-events-none">
                        <div className="absolute bottom-8 right-28 flex flex-col items-end gap-6 pointer-events-auto">

                            {/* Dialogue Area */}
                            {currentStep && (
                                <div className="mr-12 animate-in slide-in-from-right-10 duration-500">
                                    <MentorChatBubble
                                        message={currentStep.mentor_dialogue}
                                        onComplete={() => setIsThinking(false)}
                                    />

                                    <motion.div
                                        className="mt-4 flex justify-end"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 1 }}
                                    >
                                        <button
                                            onClick={handleNext}
                                            className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-600/20"
                                        >
                                            {currentStepIndex === steps.length - 1 ? "Finish Tour" : "Got it, next!"}
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </motion.div>
                                </div>
                            )}

                            {/* Mentor Avatar Container */}
                            <motion.div
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 100 }}
                                className="w-48 h-48 bg-slate-900 border border-slate-800 rounded-full p-2 shadow-2xl relative"
                            >
                                <MentorAvatar
                                    isSpeaking={!isThinking && !!currentStep}
                                    isThinking={isThinking}
                                    className="w-full h-full"
                                />

                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="absolute -top-2 -right-2 bg-slate-800 hover:bg-slate-700 text-slate-400 p-1.5 rounded-full border border-slate-700 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </motion.div>
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
}
