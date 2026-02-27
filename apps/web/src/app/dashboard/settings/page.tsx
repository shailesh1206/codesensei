"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { roadmapApi } from '@/lib/api';
import { User, Code2, Target, Clock, BookOpen, Save, Loader2, CheckCircle2, Sparkles, BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
    const { user } = useAuth();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    const [profileData, setProfileData] = useState<{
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

    useEffect(() => {
        if (user?.id) {
            fetchProfile();
        }
    }, [user?.id]);

    const fetchProfile = async () => {
        try {
            const res = await roadmapApi.getUserProfile(user!.id);
            if (res.profile) {
                setProfileData({
                    currentStatus: res.profile.currentStatus || "",
                    primaryGoal: res.profile.primaryGoal || [],
                    learningReason: res.profile.learningReason || "",
                    currentLevel: res.profile.currentLevel || "",
                    relatedBackground: res.profile.relatedBackground || [],
                    dailyTime: res.profile.dailyTime || "",
                    targetDuration: res.profile.targetDuration || "",
                    studyDays: res.profile.studyDays || [],
                    learningStyle: res.profile.learningStyle || []
                });
            }
        } catch (error) {
            console.error("No profile found or error fetching:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        setSaveSuccess(false);
        try {
            await roadmapApi.saveUserProfile({
                userId: user?.id || "00000000-0000-0000-0000-000000000000",
                ...profileData
            });
            setSaveSuccess(true);
            setTimeout(() => setSaveSuccess(false), 3000);
        } catch (error) {
            console.error("Failed to save profile:", error);
            alert("Failed to save changes.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex-1 flex items-center justify-center min-h-[50vh]">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
            </div>
        );
    }

    const isFormValid = profileData.currentStatus && profileData.primaryGoal.length > 0 && profileData.learningReason.trim().length > 0 &&
        profileData.currentLevel && profileData.relatedBackground.length > 0 && profileData.dailyTime && profileData.targetDuration &&
        profileData.studyDays.length > 0 && profileData.learningStyle.length > 0;

    // Helper for multi-select
    const toggleMulti = (field: keyof typeof profileData, val: string) => {
        const arr = profileData[field] as string[];
        if (arr.includes(val)) {
            setProfileData({ ...profileData, [field]: arr.filter(v => v !== val) });
        } else {
            setProfileData({ ...profileData, [field]: [...arr, val] });
        }
    };

    const MultiSelectTags = ({ field, options }: { field: keyof typeof profileData, options: string[] }) => (
        <div className="flex flex-wrap gap-2 mt-2">
            {options.map(opt => {
                const isSelected = (profileData[field] as string[]).includes(opt);
                return (
                    <button
                        key={opt}
                        onClick={() => toggleMulti(field, opt)}
                        className={cn(
                            "px-4 py-2 rounded-xl text-sm font-semibold transition-all border",
                            isSelected ? "bg-indigo-600/20 border-indigo-500 text-indigo-300" : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                        )}
                    >
                        {opt}
                    </button>
                )
            })}
        </div>
    );

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8 fade-in slide-in-from-bottom-4 duration-500 animate-in mb-20">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-white tracking-tight">Settings</h1>
                <p className="text-slate-400">Manage your account preferences and AI Mentor context.</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                <div className="border-b border-slate-800 p-6 bg-slate-900/50 flex items-center gap-3">
                    <div className="bg-indigo-500/10 p-2 rounded-lg">
                        <BookOpen className="h-5 w-5 text-indigo-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">AI Mentor Context</h2>
                        <p className="text-sm text-slate-400">This data is used to personalize your generated learning roadmaps.</p>
                    </div>
                </div>

                <div className="p-6 md:p-8 space-y-8">

                    {/* Section 1: Persona */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                                <User className="h-4 w-4 text-emerald-400" />
                                Current Status
                            </label>
                            <select
                                value={profileData.currentStatus}
                                onChange={(e) => setProfileData({ ...profileData, currentStatus: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium appearance-none"
                            >
                                <option value="" disabled>Select status</option>
                                {["School Student", "College Student", "Working Professional", "Business Owner", "Freelancer", "Career Break", "Other"].map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                                <Code2 className="h-4 w-4 text-cyan-400" />
                                Current Level
                            </label>
                            <select
                                value={profileData.currentLevel}
                                onChange={(e) => setProfileData({ ...profileData, currentLevel: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium appearance-none"
                            >
                                <option value="" disabled>Select level</option>
                                {["Absolute Beginner", "Beginner", "Intermediate", "Advanced", "Professional"].map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Section: Text Area */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-yellow-400" />
                            Learning Motivation
                        </label>
                        <textarea
                            value={profileData.learningReason}
                            onChange={(e) => setProfileData({ ...profileData, learningReason: e.target.value })}
                            className="w-full h-24 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none shadow-inner"
                            placeholder="Why are you learning this? (ex: 'I want to build my own startup', 'Prep for an interview')..."
                        />
                    </div>

                    {/* Section: Multi-Selects (Goal & Background) */}
                    <div className="space-y-6">
                        <div className="space-y-2 flex flex-col">
                            <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                                <Target className="h-4 w-4 text-rose-400" />
                                Primary Goals
                            </label>
                            <MultiSelectTags field="primaryGoal" options={["Basic Knowledge", "Skill Development", "Job Preparation", "Freelancing", "Start Business", "Crack Exam", "Income Generation", "Career Switch", "Hobby", "Research Level", "Other"]} />
                        </div>
                        <div className="space-y-2 flex flex-col">
                            <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                                <BookOpen className="h-4 w-4 text-purple-400" />
                                Related Background (If any)
                            </label>
                            <MultiSelectTags field="relatedBackground" options={["Tech", "Commerce", "Arts", "Medical", "Law", "Engineering", "Business", "None"]} />
                        </div>
                    </div>

                    {/* Section: Time & Duration */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                                <Clock className="h-4 w-4 text-amber-400" />
                                Daily Time Commitment
                            </label>
                            <select
                                value={profileData.dailyTime}
                                onChange={(e) => setProfileData({ ...profileData, dailyTime: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium appearance-none"
                            >
                                <option value="" disabled>Select commitment</option>
                                {["30 minutes", "1 hour", "2 hours", "3–4 hours", "6+ hours"].map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                                <Clock className="h-4 w-4 text-orange-400" />
                                Target Duration
                            </label>
                            <select
                                value={profileData.targetDuration}
                                onChange={(e) => setProfileData({ ...profileData, targetDuration: e.target.value })}
                                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-medium appearance-none"
                            >
                                <option value="" disabled>Select duration</option>
                                {["1 month", "3 months", "6 months", "1 year", "2+ years", "No deadline"].map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                        </div>
                    </div>

                    {/* Section: Study Days & Style */}
                    <div className="space-y-6">
                        <div className="space-y-2 flex flex-col">
                            <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                                <Clock className="h-4 w-4 text-lime-400" />
                                Preferred Study Days
                            </label>
                            <MultiSelectTags field="studyDays" options={["Weekdays", "Weekends", "Flexible"]} />
                        </div>
                        <div className="space-y-2 flex flex-col">
                            <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                                <BrainCircuit className="h-4 w-4 text-pink-400" />
                                Preferred Learning Style
                            </label>
                            <MultiSelectTags field="learningStyle" options={["Video-based", "Books", "Practical Hands-on", "Project-Based", "Mentorship Guidance", "Case Study-Based", "Fast-Track Intensive", "Slow & Deep", "Structured Academic"]} />
                        </div>
                    </div>

                    <div className="pt-6 border-t border-slate-800/50 flex items-center justify-end gap-4">
                        {saveSuccess && (
                            <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium animate-in fade-in slide-in-from-right-4">
                                <CheckCircle2 className="h-4 w-4" />
                                Saved successfully
                            </div>
                        )}
                        <button
                            disabled={isSaving || !isFormValid}
                            onClick={handleSave}
                            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
                        >
                            {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                            {isSaving ? 'Saving...' : 'Save Context'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
