"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    Map,
    MoreVertical,
    Play,
    Edit2,
    Trash2,
    Share2,
    Clock,
    BarChart,
    Code2,
    Globe,
    Palette,
    BrainCircuit,
    Calendar,
    ChevronRight,
    Trophy,
    Sparkles
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { roadmapApi } from "@/lib/api";
import { cn } from "@/lib/utils";

interface RoadmapCardProps {
    roadmap: any;
    onDelete: (id: string) => void;
    onRename: (id: string, name: string) => void;
}

const CategoryIcon = ({ category, className }: { category: string, className?: string }) => {
    switch (category) {
        case 'Python': return <Code2 className={className} />;
        case 'Web Development': return <Globe className={className} />;
        case 'Data Science': return <BarChart className={className} />;
        case 'UI/UX': return <Palette className={className} />;
        case 'AI / Machine Learning': return <BrainCircuit className={className} />;
        default: return <Map className={className} />;
    }
};

const getCategoryTheme = (category: string) => {
    switch (category) {
        case 'Python': return "from-blue-600 to-yellow-500";
        case 'Web Development': return "from-purple-600 to-indigo-600";
        case 'Data Science': return "from-emerald-600 to-teal-600";
        case 'UI/UX': return "from-pink-600 to-rose-600";
        case 'AI / Machine Learning': return "from-blue-900 to-cyan-600";
        default: return "from-slate-600 to-slate-800";
    }
};

const getCategoryBackground = (category: string) => {
    switch (category) {
        case 'Python': return "https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?q=80&w=800&auto=format&fit=crop";
        case 'Web Development': return "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop";
        case 'Data Science': return "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop";
        case 'UI/UX': return "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop";
        case 'AI / Machine Learning': return "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop";
        default: return "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop";
    }
};

export default function MyRoadmapsPage() {
    const { user } = useAuth();
    const [roadmaps, setRoadmaps] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValue, setEditValue] = useState("");

    useEffect(() => {
        if (user?.id) {
            fetchRoadmaps(user.id);
        }
    }, [user?.id]);

    const fetchRoadmaps = async (userId: string) => {
        try {
            const data = await roadmapApi.getUserRoadmaps(userId);
            setRoadmaps(data.roadmaps || []);
        } catch (error) {
            console.error("Failed to fetch roadmaps:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this roadmap?")) {
            try {
                await roadmapApi.deleteRoadmap(id);
                setRoadmaps(prev => prev.filter(r => r._id !== id));
            } catch (error) {
                console.error("Failed to delete roadmap:", error);
            }
        }
    };

    const handleRenameSubmit = async (id: string) => {
        if (!editValue || !editValue.trim()) {
            setEditingId(null);
            return;
        }

        try {
            // Optimistic update
            setRoadmaps(prev => prev.map(r => r._id === id ? { ...r, customTitle: editValue.trim() } : r));
            setEditingId(null);

            // Backend update
            await roadmapApi.updateRoadmap(id, { customTitle: editValue.trim() });
        } catch (error) {
            console.error("Failed to rename roadmap:", error);
            // Revert optimistically if it fails
            fetchRoadmaps(user?.id || "");
        }
    };

    const startRename = (id: string, currentTitle: string) => {
        setEditValue(currentTitle);
        setEditingId(id);
        setActiveMenuId(null);
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">My Roadmaps</h1>
                    <p className="text-slate-400 mt-1 text-lg">Your personal collection of structured learning paths.</p>
                </div>
                <Link
                    href="/dashboard/roadmaps"
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/20 w-fit"
                >
                    <PlusIcon className="w-5 h-5" />
                    New Roadmap
                </Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-64 bg-slate-900/50 rounded-3xl animate-pulse border border-slate-800" />
                    ))}
                </div>
            ) : roadmaps.length === 0 ? (
                <div className="bg-slate-900/50 border border-dashed border-slate-800 rounded-3xl p-12 text-center">
                    <div className="bg-indigo-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Map className="w-10 h-10 text-indigo-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">No Roadmaps Saved</h2>
                    <p className="text-slate-400 max-w-md mx-auto mb-8">
                        You haven't saved any learning paths yet. Explore our career paths to generate your personalized roadmap.
                    </p>
                    <Link
                        href="/dashboard/roadmaps"
                        className="inline-flex items-center gap-2 text-indigo-400 font-semibold hover:text-indigo-300 transition-colors"
                    >
                        Browse career paths <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {roadmaps.map((roadmap) => (
                        <div
                            key={roadmap._id}
                            className="group bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-3xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col"
                        >
                            {/* Card Header with Background Image and Icon */}
                            <div
                                className="h-40 flex items-center justify-center relative p-6 bg-cover bg-center overflow-hidden"
                                style={{ backgroundImage: `url('${roadmap.imageUrl || getCategoryBackground(roadmap.category)}')` }}
                            >
                                <div className="absolute inset-0 bg-slate-900/70 group-hover:bg-slate-900/50 transition-all duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90" />

                                <div className="relative z-10 bg-slate-800/80 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-slate-700/50 transform group-hover:-translate-y-1 transition-transform duration-500">
                                    <CategoryIcon category={roadmap.category} className="w-8 h-8 text-indigo-400 drop-shadow-md" />
                                </div>
                                <div className="absolute top-4 right-4 flex gap-2 z-10">
                                    <span className="bg-slate-900/90 backdrop-blur-md text-slate-300 text-[10px] uppercase font-bold px-3 py-1.5 rounded-full border border-slate-700/50 shadow-lg flex items-center gap-1.5">
                                        {roadmap.roadmapType === 'curated' ? <Globe className="w-3 h-3 text-emerald-400" /> : <Sparkles className="w-3 h-3 text-indigo-400" />}
                                        {roadmap.roadmapType}
                                    </span>
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1 w-full mr-4">
                                        {editingId === roadmap._id ? (
                                            <input
                                                type="text"
                                                autoFocus
                                                value={editValue}
                                                onChange={(e) => setEditValue(e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') handleRenameSubmit(roadmap._id);
                                                    if (e.key === 'Escape') {
                                                        setEditingId(null);
                                                        setEditValue("");
                                                    }
                                                }}
                                                onBlur={() => handleRenameSubmit(roadmap._id)}
                                                className="w-full bg-slate-800 text-white font-bold text-xl rounded-lg px-3 py-1 border border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                            />
                                        ) : (
                                            <h3 className="text-xl font-bold text-white line-clamp-1 group-hover:text-indigo-400 transition-colors" title={roadmap.customTitle || roadmap.targetCourse}>
                                                {roadmap.customTitle || roadmap.targetCourse}
                                            </h3>
                                        )}
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className={cn(
                                                "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded flex-shrink-0",
                                                roadmap.skillLevel === 'beginner' ? "text-emerald-400 bg-emerald-500/10" :
                                                    roadmap.skillLevel === 'intermediate' ? "text-amber-400 bg-amber-500/10" :
                                                        "text-rose-400 bg-rose-500/10"
                                            )}>
                                                {roadmap.skillLevel}
                                            </span>
                                            <span className="text-slate-500 text-xs flex items-center gap-1 flex-shrink-0">
                                                <Clock className="w-3 h-3" />
                                                {roadmap.totalDuration || "Flexible"}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="relative">
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                setActiveMenuId(activeMenuId === roadmap._id ? null : roadmap._id);
                                            }}
                                            onBlur={() => setTimeout(() => setActiveMenuId(null), 150)}
                                            className="p-2 flex-shrink-0 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                                        >
                                            <MoreVertical className="w-5 h-5" />
                                        </button>

                                        {/* Dropdown Menu */}
                                        {activeMenuId === roadmap._id && (
                                            <div className="absolute top-10 right-0 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        startRename(roadmap._id, roadmap.customTitle || roadmap.targetCourse);
                                                    }}
                                                    className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700/50 flex items-center gap-2 transition-colors"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                    Rename
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        handleDelete(roadmap._id);
                                                        setActiveMenuId(null);
                                                    }}
                                                    className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 flex items-center gap-2 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                    Delete
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="mt-auto space-y-2">
                                    <div className="flex justify-between items-end">
                                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Progress</span>
                                        <span className="text-sm font-bold text-indigo-400">{roadmap.progress || 0}%</span>
                                    </div>
                                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-1000"
                                            style={{ width: `${roadmap.progress || 0}%` }}
                                        />
                                    </div>
                                </div>

                                {/* Last Updated */}
                                <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-500 border-t border-slate-800 pt-4">
                                    <Calendar className="w-3 h-3" />
                                    Updated {new Date(roadmap.updatedAt).toLocaleDateString()}
                                </div>

                                {/* Actions */}
                                <div className="mt-6 flex gap-3">
                                    <Link
                                        href={`/dashboard/roadmaps?id=${roadmap._id}`}
                                        className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-xl text-sm font-bold transition-all"
                                    >
                                        <Play className="w-4 h-4 fill-current" />
                                        Continue
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(roadmap._id)}
                                        className="p-2.5 bg-slate-800 hover:bg-red-500/10 text-slate-400 hover:text-red-500 rounded-xl transition-all"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

function PlusIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 12h14" />
            <path d="M12 5v14" />
        </svg>
    )
}
