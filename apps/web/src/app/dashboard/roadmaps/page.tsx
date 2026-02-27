"use client";

import { useState, useEffect, useRef } from "react";
import {
    Search, Sparkles, GraduationCap, ChevronRight, Loader2,
    Map as MapIcon, User, Target, Clock, BookOpen, Briefcase,
    Code2, CheckCircle2, Circle, ChevronDown, ListChecks, ArrowRight,
    Trophy, Rocket, Play, HelpCircle, ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";
import axios from "axios";
import { useAuth } from "@/context/AuthContext";
import { ROADMAP_API_URL, roadmapApi } from "@/lib/api";
import { useSearchParams, useRouter } from "next/navigation";
import {
    Globe,
    Palette,
    BrainCircuit,
    BarChart,
    Share2,
    RotateCcw,
    Check,
    Pencil
} from "lucide-react";

type Step = 'search' | 'onboarding' | 'compare' | 'view';

interface Course {
    id: string;
    title: string;
    description: string;
    slug: string;
    difficulty?: string;
    platform?: string;
    [key: string]: any;
}

interface RoadmapData {
    _id?: string;
    title?: string;
    targetCourse?: string;
    description?: string;
    comparisonMetrics?: {
        totalDuration?: string;
        weeklyTime?: string;
        modulesCount?: number;
        hasProjects?: boolean;
        finalOutcome?: string;
        bestFor?: string;
    };
    modules?: {
        week: string;
        title: string;
        description: string;
        status: string;
        topics: {
            name: string;
            description: string;
            estimatedTime: string;
            practiceTask: string;
            subtopics: string[];
            resources: { title: string, type: string, url: string }[];
        }[];
        quizzes: {
            question: string;
            options: string[];
            answer: string;
            explanation: string;
        }[];
        miniProject: {
            title: string;
            description: string;
        };
    }[];
    finalProject?: {
        title?: string;
        description?: string;
    };
    onboardingAnswers?: Record<string, unknown>;
    [key: string]: any;
}

export default function RoadmapPage() {
    const { user } = useAuth();
    const [view, setView] = useState<Step>('search');
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState<Course[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Onboarding State
    const [currentStep, setCurrentStep] = useState(0);
    const [onboardingData, setOnboardingData] = useState<{
        currentStatus: string;
        primaryGoal: string[];
        learningReason: string;
        currentLevel: string;
        relatedBackground: string[];
        dailyTime: string;
        targetDuration: string;
        studyDays: string[];
        learningStyle: string[];
    }>({
        currentStatus: "",
        primaryGoal: [],
        learningReason: "",
        currentLevel: "",
        relatedBackground: [],
        dailyTime: "",
        targetDuration: "",
        studyDays: [],
        learningStyle: []
    });

    // Roadmap Results State
    const [roadmap, setRoadmap] = useState<RoadmapData | null>(null);
    const [roadmapOptions, setRoadmapOptions] = useState<{ curated: RoadmapData, personalized: RoadmapData } | null>(null);
    const [expandedModules, setExpandedModules] = useState<number[]>([0]);
    const [isSaving, setIsSaving] = useState(false);
    const [customTitle, setCustomTitle] = useState("");
    const [showSaveModal, setShowSaveModal] = useState(false);
    const searchParams = useSearchParams();
    const router = useRouter();
    const roadmapId = searchParams.get('id');

    // Handle Category Icons
    const CategoryIcon = ({ category, className }: { category: string, className?: string }) => {
        const c = category?.toLowerCase() || '';
        if (c.includes('python')) return <Code2 className={className} />;
        if (c.includes('web')) return <Globe className={className} />;
        if (c.includes('data')) return <BarChart className={className} />;
        if (c.includes('ui') || c.includes('ux')) return <Palette className={className} />;
        if (c.includes('ai') || c.includes('machine')) return <BrainCircuit className={className} />;
        return <MapIcon className={className} />;
    };

    const getCategoryTheme = (category: string) => {
        const c = category?.toLowerCase() || '';
        if (c.includes('python')) return "from-blue-600/20 to-yellow-500/20 text-yellow-500 shadow-yellow-500/10";
        if (c.includes('web')) return "from-purple-600/20 to-indigo-600/20 text-indigo-400 shadow-indigo-500/10";
        if (c.includes('data')) return "from-emerald-600/20 to-teal-600/20 text-emerald-400 shadow-emerald-500/10";
        if (c.includes('ui') || c.includes('ux')) return "from-pink-600/20 to-rose-600/20 text-rose-400 shadow-rose-500/10";
        if (c.includes('ai') || c.includes('machine')) return "from-indigo-900/40 to-cyan-600/20 text-cyan-400 shadow-cyan-500/10";
        return "from-slate-800 to-slate-900 text-slate-400 shadow-slate-500/10";
    };

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (query.length > 1 && view === 'search') {
                fetchSuggestions(query);
            } else {
                setSuggestions([]);
                setShowDropdown(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [query, view]);

    useEffect(() => {
        if (!roadmapId && user?.id) {
            checkFirstVisit(user.id);
        } else if (roadmapId && user?.id) {
            loadSavedRoadmap(roadmapId, user.id);
        }
    }, [roadmapId, user?.id]);

    const checkFirstVisit = async (uid: string) => {
        setIsLoading(true);
        try {
            const profileResponse = await roadmapApi.getUserProfile(uid);
            if (profileResponse.profile) {
                setOnboardingData({
                    currentStatus: profileResponse.profile.currentStatus || "",
                    primaryGoal: profileResponse.profile.primaryGoal || [],
                    learningReason: profileResponse.profile.learningReason || "",
                    currentLevel: profileResponse.profile.currentLevel || "",
                    relatedBackground: profileResponse.profile.relatedBackground || [],
                    dailyTime: profileResponse.profile.dailyTime || "",
                    targetDuration: profileResponse.profile.targetDuration || "",
                    studyDays: profileResponse.profile.studyDays || [],
                    learningStyle: profileResponse.profile.learningStyle || []
                });
            }
            setView('search');
        } catch (error) {
            console.error("Failed to check user profile:", error);
            setView('search');
        } finally {
            setIsLoading(false);
        }
    };

    const loadSavedRoadmap = async (id: string, uid: string) => {
        setIsLoading(true);
        try {
            const data = await roadmapApi.getUserRoadmaps(uid);
            const found = data.roadmaps.find((r: Record<string, unknown>) => r._id === id);
            if (found) {
                setRoadmap(found);
                setView('view');
                if (found.onboardingAnswers) {
                    setOnboardingData(found.onboardingAnswers);
                }
            }
        } catch (error) {
            console.error("Failed to load saved roadmap:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchSuggestions = async (q: string) => {
        setIsLoading(true);
        try {
            const response = await axios.get(`${ROADMAP_API_URL}/roadmap/suggestions?q=${q}`);
            setSuggestions(response.data.suggestions || []);
            setShowDropdown(true);
        } catch (error) {
            console.error("Error fetching suggestions:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCourseSelect = (course: Course) => {
        setSelectedCourse(course);
        setShowDropdown(false);
        // Always trigger onboarding to review pre-filled or fill new data
        setView('onboarding');
    };

    const generatePersonalizedRoadmapForCourse = async (course: Course) => {
        setIsGeneratingRoadmap(true);
        try {
            const response = await axios.post(`${ROADMAP_API_URL}/roadmap/generate`, {
                userId: user?.id || "00000000-0000-0000-0000-000000000000", // Fallback for dev
                courseTitle: course.title,
                answers: onboardingData
            });
            setRoadmapOptions(response.data.options);
            setView('compare');
        } catch (error) {
            console.error("Error generating roadmap:", error);
            alert("Failed to generate roadmap. Please check your OpenAI API key in the service backend.");
        } finally {
            setIsGeneratingRoadmap(false);
        }
    };

    const finishOnboarding = async () => {
        setIsLoading(true);
        try {
            await roadmapApi.saveUserProfile({
                userId: user?.id || "00000000-0000-0000-0000-000000000000",
                ...onboardingData
            });
            setIsLoading(false);
            if (selectedCourse) {
                generatePersonalizedRoadmapForCourse(selectedCourse);
            } else {
                setView('search');
            }
        } catch (error) {
            console.error("Failed to save profile:", error);
            setIsLoading(false);
            // fallback, still allow them to proceed
            if (selectedCourse) {
                generatePersonalizedRoadmapForCourse(selectedCourse);
            } else {
                setView('search');
            }
        }
    };

    const handleSelectRoadmap = (selectedData: RoadmapData) => {
        const guaranteedData = {
            ...selectedData,
            targetCourse: selectedData.targetCourse || selectedCourse?.title || "Custom Course"
        };
        setRoadmap(guaranteedData);
        setCustomTitle(guaranteedData.title || `My ${guaranteedData.targetCourse} Track`);
        // Immediately save the roadmap, we can rename later
        saveSelectedRoadmap(guaranteedData);
    };

    const saveSelectedRoadmap = async (selectedData: RoadmapData, newTitle?: string) => {
        setIsSaving(true);
        try {
            const guaranteedData = {
                ...selectedData,
                targetCourse: selectedData.targetCourse || selectedCourse?.title || "Custom Course"
            };
            const response = await axios.post(`${ROADMAP_API_URL}/roadmap/save`, {
                userId: user?.id || "00000000-0000-0000-0000-000000000000",
                roadmapData: guaranteedData,
                customTitle: newTitle || customTitle || guaranteedData.title || `My ${guaranteedData.targetCourse} Track`
            });
            setRoadmap(response.data.roadmap);
            setView('view');
            setShowSaveModal(false);
        } catch (error) {
            console.error("Error saving roadmap:", error);
            alert("Failed to save selected roadmap.");
        } finally {
            setIsSaving(false);
        }
    };

    const onboardingSteps = [
        {
            id: 'currentStatus',
            type: 'single',
            title: "Current Status",
            question: "How do you identify currently?",
            icon: User,
            options: ["School Student", "College Student", "Working Professional", "Business Owner", "Freelancer", "Career Break", "Other"]
        },
        {
            id: 'primaryGoal',
            type: 'multi',
            title: "Primary Goal",
            question: "What is your main objective?",
            icon: Target,
            options: ["Basic Knowledge", "Skill Development", "Job Preparation", "Freelancing", "Start Business", "Crack Exam", "Income Generation", "Career Switch", "Hobby", "Research Level", "Other"]
        },
        {
            id: 'learningReason',
            type: 'text',
            title: "Learning Motivation",
            question: "Why are you learning this?",
            icon: Sparkles,
            options: [] // Empty for text
        },
        {
            id: 'currentLevel',
            type: 'single',
            title: "Current Level Assessment",
            question: "What is your current level?",
            icon: Code2,
            options: ["Absolute Beginner", "Beginner", "Intermediate", "Advanced", "Professional"]
        },
        {
            id: 'relatedBackground',
            type: 'multi',
            title: "Related Background",
            question: "Do you have any related background?",
            icon: BookOpen,
            options: ["Tech", "Commerce", "Arts", "Medical", "Law", "Engineering", "Business", "None"]
        },
        {
            id: 'dailyTime',
            type: 'single',
            title: "Daily Time Commitment",
            question: "How much time can you dedicate daily?",
            icon: Clock,
            options: ["30 minutes", "1 hour", "2 hours", "3–4 hours", "6+ hours"]
        },
        {
            id: 'targetDuration',
            type: 'single',
            title: "Target Duration",
            question: "When do you want to complete this?",
            icon: Clock,
            options: ["1 month", "3 months", "6 months", "1 year", "2+ years", "No deadline"]
        },
        {
            id: 'studyDays',
            type: 'multi',
            title: "Preferred Study Days",
            question: "When do you prefer to study?",
            icon: Clock,
            options: ["Weekdays", "Weekends", "Flexible"]
        },
        {
            id: 'learningStyle',
            type: 'multi',
            title: "Preferred Learning Style",
            question: "How do you learn best?",
            icon: BrainCircuit,
            options: ["Video-based", "Books", "Practical Hands-on", "Project-Based", "Mentorship Guidance", "Case Study-Based", "Fast-Track Intensive", "Slow & Deep", "Structured Academic"]
        }
    ];

    if (isGeneratingRoadmap) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center min-h-[70vh] space-y-12 fade-in slide-in-from-bottom-8 duration-1000 animate-in">
                <div className="relative">
                    <div className="absolute inset-0 bg-indigo-500/30 rounded-full blur-[60px] animate-pulse" />
                    <div className="relative bg-slate-900 border border-slate-800 p-10 rounded-full shadow-2xl">
                        <BrainCircuit className="h-20 w-20 text-indigo-400" />
                        <div className="absolute top-0 right-0 -mr-2 -mt-2">
                            <Sparkles className="h-8 w-8 text-yellow-500 animate-bounce" />
                        </div>
                    </div>
                </div>
                <div className="text-center space-y-6 max-w-xl">
                    <h2 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
                        Synthesizing Career Context...
                    </h2>
                    <p className="text-slate-400 text-xl leading-relaxed">
                        The AI Mentor is evaluating your <span className="text-white font-semibold">{onboardingData.currentLevel || 'current'}</span> proficiency, thoroughly aligning with your professional goals, and compiling an industry-standard curriculum.
                    </p>
                </div>
                <div className="flex items-center gap-4 bg-slate-900/80 border border-slate-800 px-8 py-4 rounded-full shadow-2xl backdrop-blur-md">
                    <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
                    <span className="font-semibold text-slate-200 tracking-wide text-lg">Generating personalized modules...</span>
                </div>
            </div>
        );
    }

    if (view === 'onboarding') {
        const step = onboardingSteps[currentStep];
        const progress = ((currentStep + 1) / onboardingSteps.length) * 100;

        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-2xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-widest">
                            <span>Step {currentStep + 1} of {onboardingSteps.length}</span>
                            <span>{Math.round(progress)}% Complete</span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-indigo-500 transition-all duration-500 ease-out"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="bg-indigo-500/10 p-3 rounded-2xl">
                                <step.icon className="h-8 w-8 text-indigo-400" />
                            </div>
                            <div className="space-y-1">
                                <h2 className="text-sm font-bold text-indigo-400 uppercase tracking-widest">{step.title}</h2>
                                <h3 className="text-2xl font-bold text-white">{step.question}</h3>
                            </div>
                        </div>

                        {step.type === 'text' ? (
                            <textarea
                                className="w-full h-40 bg-slate-950/50 border border-slate-800 rounded-2xl p-6 text-white text-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none placeholder:text-slate-600 shadow-inner"
                                placeholder="Type your answer here..."
                                value={onboardingData[step.id as keyof typeof onboardingData] as string}
                                onChange={(e) => setOnboardingData({ ...onboardingData, [step.id]: e.target.value })}
                            />
                        ) : step.type === 'single' ? (
                            <div className="relative">
                                <select
                                    value={onboardingData[step.id as keyof typeof onboardingData] as string}
                                    onChange={(e) => {
                                        setOnboardingData({ ...onboardingData, [step.id]: e.target.value });
                                        if (currentStep < onboardingSteps.length - 1) {
                                            setTimeout(() => setCurrentStep(prev => prev + 1), 400);
                                        }
                                    }}
                                    className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl px-6 py-5 text-white text-lg focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium appearance-none cursor-pointer hover:border-slate-700 shadow-inner"
                                >
                                    <option value="" disabled className="text-slate-500">Select your answer...</option>
                                    {step.options?.map((option: Record<string, unknown> | string) => {
                                        const label = typeof option === 'string' ? option : option.label as string;
                                        const value = typeof option === 'string' ? option.toLowerCase() : option.value as string;
                                        return (
                                            <option key={value} value={value} className="bg-slate-900 py-2">
                                                {label}
                                            </option>
                                        );
                                    })}
                                </select>
                                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <ChevronDown className="h-6 w-6 text-slate-400" />
                                </div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {step.options?.map((option: Record<string, unknown> | string) => {
                                    const label = typeof option === 'string' ? option : option.label as string;
                                    const value = typeof option === 'string' ? option.toLowerCase() : option.value as string;

                                    const isSelected = (onboardingData[step.id as keyof typeof onboardingData] as string[]).includes(value);

                                    return (
                                        <button
                                            key={label}
                                            onClick={() => {
                                                const arr = onboardingData[step.id as keyof typeof onboardingData] as string[];
                                                if (arr.includes(value)) {
                                                    setOnboardingData({ ...onboardingData, [step.id]: arr.filter(v => v !== value) });
                                                } else {
                                                    setOnboardingData({ ...onboardingData, [step.id]: [...arr, value] });
                                                }
                                            }}
                                            className={cn(
                                                "text-left p-6 rounded-2xl border transition-all duration-300 group relative overflow-hidden",
                                                isSelected
                                                    ? "bg-indigo-600/10 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.1)]"
                                                    : "bg-slate-950/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
                                            )}
                                        >
                                            <div className="relative z-10">
                                                <p className={cn(
                                                    "font-bold text-lg",
                                                    isSelected ? "text-white" : "text-slate-300 group-hover:text-white"
                                                )}>{label}</p>
                                                {typeof option !== 'string' && (option as any).desc && (
                                                    <p className="text-xs text-slate-500 mt-1">{(option as any).desc}</p>
                                                )}
                                            </div>
                                            {isSelected && (
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                                    <CheckCircle2 className="h-6 w-6 text-indigo-500" />
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        )}

                        <div className="pt-4 flex items-center justify-between">
                            <button
                                onClick={() => currentStep > 0 && setCurrentStep(prev => prev - 1)}
                                className={cn(
                                    "px-6 py-2 rounded-xl text-sm font-bold text-slate-400 hover:text-white transition-colors",
                                    currentStep === 0 && "opacity-0 pointer-events-none"
                                )}
                            >
                                Back
                            </button>
                            {currentStep === onboardingSteps.length - 1 ? (
                                <button
                                    disabled={isLoading || (() => {
                                        const val = onboardingData[step.id as keyof typeof onboardingData];
                                        if (step.type === 'text') return (val as string).trim().length === 0;
                                        if (step.type === 'multi') return (val as string[]).length === 0;
                                        return (val as string).length === 0;
                                    })()}
                                    onClick={finishOnboarding}
                                    className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:bg-slate-800 text-white font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
                                >
                                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (selectedCourse ? <Rocket className="h-5 w-5" /> : <Search className="h-5 w-5" />)}
                                    {selectedCourse ? "Generate My Roadmap" : "Continue to Search"}
                                </button>
                            ) : (
                                <button
                                    disabled={(() => {
                                        const val = onboardingData[step.id as keyof typeof onboardingData];
                                        if (step.type === 'text') return (val as string).trim().length === 0;
                                        if (step.type === 'multi') return (val as string[]).length === 0;
                                        return (val as string).length === 0;
                                    })()}
                                    onClick={() => setCurrentStep(prev => prev + 1)}
                                    className="px-8 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold flex items-center gap-2 transition-all"
                                >
                                    Next Step
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (view === 'compare' && roadmapOptions) {
        return (
            <div className="max-w-6xl mx-auto space-y-12 py-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-white tracking-tight">Choose Your Learning Path</h1>
                    <p className="text-slate-400 text-lg">We&apos;ve prepared two professional options for you. Select the one that fits your goals best.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    {/* Curated Option */}
                    <div className="flex flex-col bg-slate-900/50 border border-slate-800 rounded-3xl p-8 hover:border-slate-700 transition-all group">
                        <div className="space-y-6 flex-1">
                            <div className="space-y-1">
                                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Option 1</span>
                                <h2 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">Curated Industry Roadmap</h2>
                                <p className="text-sm text-slate-400 leading-relaxed">Structured learning path inspired by globally recognized curriculum standards. Trusted by professionals worldwide.</p>
                            </div>

                            {roadmapOptions.curated ? (
                                <div className="space-y-4 py-6 border-y border-slate-800/50">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500">Total Duration</span>
                                        <span className="text-white font-semibold">{roadmapOptions.curated.comparisonMetrics?.totalDuration || "Flexible"}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500">Weekly Commitment</span>
                                        <span className="text-white font-semibold">{roadmapOptions.curated.comparisonMetrics?.weeklyTime || "Varies"}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500">Modules</span>
                                        <span className="text-white font-semibold">{roadmapOptions?.curated.comparisonMetrics?.modulesCount || roadmapOptions?.curated.modules?.length} Modules</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500">Projects Included</span>
                                        <span className="text-white font-semibold">{roadmapOptions.curated.comparisonMetrics?.hasProjects ? 'Yes' : 'No'}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500">Outcome</span>
                                        <span className="text-white font-semibold">{roadmapOptions.curated.comparisonMetrics?.finalOutcome || "Core Proficiency"}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-slate-500">Best For</span>
                                        <span className="text-white font-semibold text-right max-w-[150px]">{roadmapOptions.curated.comparisonMetrics?.bestFor || "General mastery"}</span>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-2 opacity-50">
                                    <Loader2 className="w-8 h-8 animate-spin text-slate-600" />
                                    <p className="text-xs text-slate-500">Fetching curated industry standards...</p>
                                </div>
                            )}
                        </div>

                        <button
                            onClick={() => handleSelectRoadmap(roadmapOptions.curated)}
                            disabled={isLoading || !roadmapOptions.curated}
                            className="mt-8 w-full py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all flex items-center justify-center gap-2 group-hover:scale-[1.02] disabled:opacity-50"
                        >
                            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Select Curated Path"}
                        </button>
                    </div>

                    {/* AI Personalized Option */}
                    <div className="flex flex-col bg-indigo-600/5 border-2 border-indigo-500/50 rounded-3xl p-8 transition-all hover:bg-indigo-600/10 relative overflow-hidden group shadow-[0_0_40px_rgba(99,102,241,0.1)]">
                        <div className="absolute top-0 right-0 px-4 py-1 bg-indigo-500 text-[10px] font-bold text-white uppercase tracking-widest rounded-bl-xl">Recommended</div>
                        <div className="space-y-6 flex-1 relative z-10">
                            <div className="space-y-1">
                                <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-widest">Option 2</span>
                                <h2 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors flex items-center gap-2 line-clamp-2" title={roadmapOptions.personalized.title || "AI Personalized Roadmap"}>
                                    {roadmapOptions.personalized.title || "AI Personalized Roadmap"}
                                    <Sparkles className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                                </h2>
                                <p className="text-sm text-slate-300 leading-relaxed">Generated uniquely for you based on your experience, schedule, and career goals. Optimized for maximum retention.</p>
                            </div>

                            <div className="space-y-4 py-6 border-y border-indigo-500/20">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Total Duration</span>
                                    <span className="text-white font-semibold">{roadmapOptions.personalized.comparisonMetrics?.totalDuration || "Flexible"}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Weekly Commitment</span>
                                    <span className="text-white font-semibold">{roadmapOptions.personalized.comparisonMetrics?.weeklyTime || "Varies"}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Modules</span>
                                    <span className="text-white font-semibold">{roadmapOptions?.personalized.comparisonMetrics?.modulesCount || roadmapOptions?.personalized.modules?.length} Modules</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Projects Included</span>
                                    <span className="text-white font-semibold">{roadmapOptions.personalized.comparisonMetrics?.hasProjects ? 'Yes' : 'No'}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Outcome</span>
                                    <span className="text-white font-semibold">{roadmapOptions.personalized.comparisonMetrics?.finalOutcome || "Personal Goal"}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-400">Best For</span>
                                    <span className="text-white font-semibold text-right max-w-[150px]">{roadmapOptions.personalized.comparisonMetrics?.bestFor || "Optimized learning"}</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => handleSelectRoadmap(roadmapOptions.personalized)}
                            disabled={isLoading}
                            className="mt-8 w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 group-hover:scale-[1.02]"
                        >
                            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <><Rocket className="h-5 w-5" /> Select Personalized Path</>}
                        </button>
                    </div>
                </div>

                <p className="text-center text-xs text-slate-500 italic max-w-sm mx-auto">
                    Note: Both paths follow industry-recognized structures and do not represent any single third-party provider.
                </p>
            </div>
        );
    }

    if (view === 'view' && roadmap) {
        return (
            <div className="max-w-5xl mx-auto space-y-8 pb-20 animate-in fade-in zoom-in-95 duration-700">
                {/* Save Roadmap Modal */}
                {showSaveModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
                        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 max-w-md w-full shadow-2xl space-y-6">
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold text-white">Save Roadmap</h3>
                                <p className="text-slate-400">Give your learning path a personal name to help you stay organized.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Roadmap Name</label>
                                    <input
                                        type="text"
                                        value={customTitle}
                                        onChange={(e) => setCustomTitle(e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    />
                                </div>
                                <div className="flex gap-4 pt-2">
                                    <button
                                        onClick={() => setShowSaveModal(false)}
                                        className="flex-1 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={() => saveSelectedRoadmap(roadmap, customTitle)}
                                        disabled={isSaving}
                                        className="flex-1 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-lg shadow-indigo-600/20 disabled:opacity-50"
                                    >
                                        {isSaving ? "Saving..." : "Save Now"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Main Action Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-4">
                    <div className="flex items-center gap-5">
                        <div className={cn(
                            "w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-2xl",
                            getCategoryTheme(roadmap.category)
                        )}>
                            <CategoryIcon category={roadmap.category} className="w-8 h-8" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-3xl font-bold text-white tracking-tight">{roadmap.customTitle || roadmap.targetCourse}</h1>
                                {roadmap._id && (
                                    <span className="flex items-center gap-1 bg-indigo-500/20 text-indigo-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-indigo-500/20 uppercase">
                                        <Check className="w-3 h-3" /> Saved
                                    </span>
                                )}
                            </div>
                            <p className="text-slate-400 mt-1 line-clamp-1 max-w-xl">{roadmap.goal}</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {!roadmap._id ? (
                            <button
                                onClick={() => setShowSaveModal(true)}
                                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20"
                            >
                                <Rocket className="w-5 h-5" /> Save Roadmap
                            </button>
                        ) : (
                            <button
                                onClick={() => setShowSaveModal(true)}
                                className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-3 rounded-xl font-bold transition-all"
                            >
                                <Pencil className="w-4 h-4" /> Rename
                            </button>
                        )}
                        <button
                            onClick={() => router.push(`/classroom/${roadmap._id}`)}
                            disabled={!roadmap._id}
                            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed">
                            <Play className="w-5 h-5 fill-current" /> Start Learning
                        </button>
                        <button className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition-all">
                            <Share2 className="w-5 h-5" />
                        </button>
                        <button className="p-3 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition-all">
                            <RotateCcw className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Sub-Header Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4 group hover:border-indigo-500/30 transition-all">
                        <div className="p-3 bg-indigo-500/10 rounded-xl group-hover:bg-indigo-500/20 transition-colors">
                            <Clock className="w-5 h-5 text-indigo-400" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest leading-none mb-1">Duration</p>
                            <p className="text-sm font-bold text-white">{roadmap.totalDuration || "8-12 Weeks"}</p>
                        </div>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4 group hover:border-indigo-500/30 transition-all">
                        <div className="p-3 bg-emerald-500/10 rounded-xl group-hover:bg-emerald-500/20 transition-colors">
                            <BarChart className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest leading-none mb-1">Commitment</p>
                            <p className="text-sm font-bold text-white">{roadmap.comparisonMetrics?.weeklyTime || "10h / week"}</p>
                        </div>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4 group hover:border-indigo-500/30 transition-all">
                        <div className="p-3 bg-amber-500/10 rounded-xl group-hover:bg-amber-500/20 transition-colors">
                            <GraduationCap className="w-5 h-5 text-amber-400" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest leading-none mb-1">Difficulty</p>
                            <p className="text-sm font-bold text-white capitalize">{roadmap.skillLevel}</p>
                        </div>
                    </div>
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center gap-4 group hover:border-indigo-500/30 transition-all">
                        <div className="p-3 bg-purple-500/10 rounded-xl group-hover:bg-purple-500/20 transition-colors">
                            <ListChecks className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest leading-none mb-1">Modules</p>
                            <p className="text-sm font-bold text-white">{roadmap.modules?.length || 0} Professional</p>
                        </div>
                    </div>
                </div>

                {/* ... (Existing Timeline and Final Project cards) ... */}

                {/* The Timeline */}
                <div className="space-y-6">
                    {roadmap.modules && roadmap.modules.map((module, idx) => (
                        <div key={idx} className="relative pl-8 md:pl-12 group">
                            {/* Vertical Line */}
                            {roadmap.modules && idx < roadmap.modules.length - 1 && (
                                <div className="absolute left-4 md:left-6 top-10 bottom-0 w-0.5 bg-slate-800 group-hover:bg-indigo-500/30 transition-colors" />
                            )}

                            {/* Number Circle */}
                            <div className={cn(
                                "absolute left-0 md:left-2 top-0 w-8 h-8 md:w-9 md:h-9 rounded-full border-2 flex items-center justify-center transition-all duration-500 z-10 bg-slate-950",
                                module.status === 'completed' ? "bg-indigo-500 border-indigo-500 text-white shadow-lg shadow-indigo-500/30" :
                                    module.status === 'unlocked' ? "border-indigo-500 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.2)]" :
                                        "border-slate-800 text-slate-600"
                            )}>
                                {module.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : <span className="text-sm font-bold">{idx + 1}</span>}
                            </div>

                            <div className={cn(
                                "border rounded-2xl overflow-hidden shadow-xl transition-all duration-300",
                                module.status === 'locked' ? "bg-slate-900/40 border-slate-800 opacity-60" : "bg-slate-900 border-slate-800 hover:border-slate-700"
                            )}>
                                <button
                                    onClick={() => {
                                        if (expandedModules.includes(idx)) {
                                            setExpandedModules(prev => prev.filter(i => i !== idx));
                                        } else {
                                            setExpandedModules(prev => [...prev, idx]);
                                        }
                                    }}
                                    className="w-full text-left p-6 flex items-start justify-between gap-4"
                                >
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">{module.week}</span>
                                            {module.status === 'locked' && <Circle className="w-3 h-3 text-slate-600" />}
                                        </div>
                                        <h3 className="text-xl font-bold text-white tracking-tight">{module.title}</h3>
                                        <p className="text-sm text-slate-400">{module.description}</p>
                                    </div>
                                    <ChevronDown className={cn(
                                        "w-5 h-5 text-slate-500 transition-transform duration-300",
                                        expandedModules.includes(idx) && "rotate-180"
                                    )} />
                                </button>

                                {expandedModules.includes(idx) && (
                                    <div className="px-6 pb-8 space-y-6 pt-2 border-t border-slate-800/50 animate-in slide-in-from-top-2 duration-300">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {module.topics && Array.isArray(module.topics) && module.topics.map((topic: Record<string, unknown>, tIdx: number) => (
                                                <div key={tIdx} className="bg-slate-950/50 border border-slate-800 p-5 rounded-xl space-y-4 flex flex-col">
                                                    <div className="flex items-center justify-between">
                                                        <h4 className="font-bold text-white text-lg">{String(topic.name)}</h4>
                                                        <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md">
                                                            <Clock className="w-3 h-3" />
                                                            {String(topic.estimatedTime)}
                                                        </div>
                                                    </div>
                                                    {typeof topic.description === 'string' && topic.description ? (
                                                        <p className="text-sm text-slate-400 leading-relaxed border-l-2 border-indigo-500/30 pl-3">
                                                            {String(topic.description)}
                                                        </p>
                                                    ) : null}

                                                    {/* Subtopics */}
                                                    <div className="space-y-4 pt-2">
                                                        <ul className="space-y-3">
                                                            {Array.isArray(topic.subtopics) ? topic.subtopics.map((sub: string, sIdx: number) => (
                                                                <li key={sIdx} className="text-sm text-slate-300 flex items-start gap-3 bg-slate-900/40 p-3 rounded-lg border border-slate-800/50 hover:bg-slate-900/80 transition-colors">
                                                                    <div className="w-2 h-2 bg-indigo-500 rounded-full mt-1.5 shrink-0 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                                                                    <span className="leading-relaxed">{sub}</span>
                                                                </li>
                                                            )) : null}
                                                        </ul>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Final Project Card */}
                {roadmap.finalProject && (
                    <div className="bg-gradient-to-r from-indigo-600 to-cyan-600 rounded-3xl p-1 shadow-2xl overflow-hidden mt-12">
                        <div className="bg-slate-900 rounded-[22px] p-8 md:p-12 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -mr-32 -mt-32" />
                            <div className="relative z-10 md:flex items-center gap-12">
                                <div className="space-y-4 md:w-2/3">
                                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest">
                                        Ultimate Goal
                                    </span>
                                    <h2 className="text-3xl font-bold text-white tracking-tight">Final Capstone: {roadmap.finalProject.title}</h2>
                                    <p className="text-slate-400 text-lg leading-relaxed">{roadmap.finalProject.description}</p>
                                    <div className="flex items-center gap-4 pt-4">
                                        <button className="px-10 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-xl shadow-indigo-600/30">
                                            Unlock Project Lab
                                        </button>
                                        <button className="px-10 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-all">
                                            Resources
                                        </button>
                                    </div>
                                </div>
                                <div className="hidden md:block w-1/3">
                                    <div className="relative animate-bounce duration-[3000ms]">
                                        <div className="absolute -inset-4 bg-indigo-500/20 rounded-full blur-2xl" />
                                        <Trophy className="w-40 h-40 text-indigo-500 relative z-10 mx-auto" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                {/* Hero Section */}
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium">
                        <Sparkles className="w-3 h-3" />
                        AI-Powered Career Architect
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                        Where do you want to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">go next?</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-xl mx-auto">
                        Build your personalized learning roadmap using global course data and AI-guided career paths.
                    </p>
                </div>

                {/* Search Bar Container */}
                <div className="relative group" ref={dropdownRef}>
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000"></div>
                    <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
                        <div className="pl-6 pointer-events-none">
                            <Search className="h-6 w-6 text-slate-500" />
                        </div>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onFocus={() => query.length > 1 && setShowDropdown(true)}
                            placeholder="Search courses, skills, or career paths (e.g., Python, Data Science)"
                            className="w-full bg-transparent px-6 py-5 text-lg text-white placeholder-slate-500 focus:outline-none"
                        />
                        {isLoading && (
                            <div className="pr-6">
                                <Loader2 className="h-5 w-5 text-indigo-500 animate-spin" />
                            </div>
                        )}
                    </div>

                    {/* Suggestions Dropdown */}
                    {showDropdown && suggestions.length > 0 && (
                        <div className="absolute top-full left-0 right-0 mt-4 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200">
                            <div className="p-2">
                                <p className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    Recommended Paths & Courses
                                </p>
                                <div className="space-y-1">
                                    {suggestions.map((item, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleCourseSelect(item)}
                                            className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-800/50 flex items-start gap-4 transition-colors group"
                                        >
                                            <div className="mt-1 bg-indigo-500/10 p-2 rounded-lg group-hover:bg-indigo-500/20 transition-colors">
                                                <GraduationCap className="w-5 h-5 text-indigo-400" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between">
                                                    <h4 className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">
                                                        {item.title}
                                                    </h4>
                                                    <span className={cn(
                                                        "text-[10px] px-2 py-0.5 rounded-full font-medium uppercase",
                                                        item.difficulty === 'Beginner' ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                                                            item.difficulty === 'Intermediate' ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                                                                "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                                                    )}>
                                                        {item.difficulty}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-400 line-clamp-1 mt-1">
                                                    {item.description}
                                                </p>
                                                <div className="flex items-center gap-3 mt-2">
                                                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                                        <MapIcon className="w-3 h-3" />
                                                        Industry-standard curriculum
                                                    </span>
                                                </div>
                                            </div>
                                            <ChevronRight className="w-4 h-4 text-slate-600 self-center group-hover:text-slate-300" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-slate-950/50 p-4 border-t border-slate-800">
                                <p className="text-[10px] text-slate-500 text-center">
                                    AI-powered suggestions based on current market trends and global demand.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Trending Badges */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                    <span className="text-sm text-slate-500 mr-2">Trending:</span>
                    {["Full Stack Web", "Machine Learning", "System Design", "Cloud Architecture"].map((tag) => (
                        <button
                            key={tag}
                            onClick={() => setQuery(tag)}
                            className="px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-400 hover:border-indigo-500/50 hover:text-white transition-all"
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
