"use client";

import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Trophy, Target, Zap, Code2, Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import { LEARNING_API_URL, ROADMAP_API_URL } from "@/lib/api";

interface Course {
    _id: string;
    title: string;
    description: string;
    difficulty: string;
    duration?: string;
}

interface RoadmapNode {
    _id: string;
    title: string;
    description: string;
    status: 'locked' | 'unlocked' | 'completed';
}

interface Roadmap {
    _id: string;
    goal: string;
    skillLevel: string;
    nodes: RoadmapNode[];
}

export default function DashboardPage() {
    const { user } = useAuth();
    const [courses, setCourses] = useState<Course[]>([]);
    const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch available courses from Learning Service
                const coursesPromise = axios.get(`${LEARNING_API_URL}/courses`);

                // Fetch user roadmap from Roadmap Service
                const roadmapPromise = user?.id
                    ? axios.get(`${ROADMAP_API_URL}/roadmap/${user.id}`).catch(() => ({ data: null }))
                    : Promise.resolve({ data: null });

                const [coursesRes, roadmapRes] = await Promise.all([coursesPromise, roadmapPromise]);

                setCourses(coursesRes.data.courses || []);
                setRoadmap(roadmapRes.data);
            } catch (error) {
                console.error("Failed to fetch dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchDashboardData();
        }
    }, [user]);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    Welcome back, <span className="text-indigo-400">{user?.full_name?.split(" ")[0] || "Sensei"}</span> 👋
                </h1>
                <p className="text-slate-400">Here&apos;s what&apos;s happening with your learning progress.</p>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
            >
                {/* Stats Card 1 */}
                <motion.div variants={item} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden group hover:border-indigo-500/30 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Trophy className="w-16 h-16 text-indigo-500" />
                    </div>
                    <div className="relative z-10">
                        <div className="text-sm font-medium text-slate-400 mb-1">Current Streak</div>
                        <div className="text-3xl font-bold text-white mb-2">3 Days</div>
                        <div className="text-xs text-emerald-400 flex items-center gap-1">
                            <Zap className="w-3 h-3" />
                            Top 15% of learners
                        </div>
                    </div>
                </motion.div>

                {/* Stats Card 2 */}
                <motion.div variants={item} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden group hover:border-purple-500/30 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Target className="w-16 h-16 text-purple-500" />
                    </div>
                    <div className="relative z-10">
                        <div className="text-sm font-medium text-slate-400 mb-1">XP Earned</div>
                        <div className="text-3xl font-bold text-white mb-2">1,250</div>
                        <div className="text-xs text-purple-400">Level 5 Apprentice</div>
                    </div>
                </motion.div>

                {/* Stats Card 3 */}
                <motion.div variants={item} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden group hover:border-emerald-500/30 transition-colors">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Clock className="w-16 h-16 text-emerald-500" />
                    </div>
                    <div className="relative z-10">
                        <div className="text-sm font-medium text-slate-400 mb-1">Hours Spent</div>
                        <div className="text-3xl font-bold text-white mb-2">12.5h</div>
                        <div className="text-xs text-slate-500">Last 7 days</div>
                    </div>
                </motion.div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Continue Learning */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-2 space-y-6"
                >
                    <h2 className="text-xl font-bold text-white">Continue Learning</h2>

                    {courses.length > 0 ? (
                        <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/50 to-slate-900 border border-indigo-500/30 relative overflow-hidden">
                            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
                            <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3">
                                        <span className="capitalize">{courses[0].difficulty}</span> Path
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">{courses[0].title}</h3>
                                    <p className="text-slate-400 text-sm mb-4 max-w-md">{courses[0].description}</p>

                                    <div className="w-full max-w-xs h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
                                        <div className="w-[10%] h-full bg-indigo-500 rounded-full" />
                                    </div>
                                    <div className="text-xs text-slate-500">Just Started</div>
                                </div>

                                <Link href={`/dashboard/learning/${courses[0]._id}`} className="shrink-0 px-6 py-3 bg-white text-slate-950 font-bold rounded-xl hover:bg-slate-200 transition-colors flex items-center gap-2">
                                    Start Learning
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 relative text-center">
                            <p className="text-slate-400">Generate a new AI roadmap to start learning!</p>
                            <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500">
                                Create Roadmap
                            </button>
                        </div>
                    )}

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                        <div className="p-6 border-b border-slate-800">
                            <h3 className="text-lg font-bold text-white">Recommended for You</h3>
                        </div>
                        <div className="divide-y divide-slate-800">
                            {courses.slice(1).map((course) => (
                                <div key={course._id} className="p-4 flex items-center gap-4 hover:bg-slate-800/50 transition-colors cursor-pointer group">
                                    <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-slate-700 transition-colors">
                                        <Code2 className="w-6 h-6 text-slate-400 group-hover:text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-white font-medium group-hover:text-indigo-400 transition-colors">{course.title}</h4>
                                        <p className="text-xs text-slate-500 capitalize">{course.difficulty} • Full Course</p>
                                    </div>
                                    <button className="p-2 text-slate-400 hover:text-white">
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>
                            ))}
                            {courses.length <= 1 && (
                                <div className="p-6 text-center text-slate-500 text-sm">
                                    No more courses available right now.
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>

                {/* Sidebar Widgets */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-6"
                >
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                        <h3 className="text-lg font-bold text-white mb-4">Your Roadmap</h3>
                        {roadmap && roadmap.nodes.length > 0 ? (
                            <div className="space-y-4">
                                {roadmap.nodes.slice(0, 4).map((node, index) => (
                                    <div key={node._id} className={`flex items-start gap-3 ${node.status === 'completed' ? 'opacity-50' : ''}`}>
                                        <div className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${node.status === 'completed' ? 'bg-emerald-500' :
                                            node.status === 'unlocked' ? 'border-2 border-indigo-500 bg-indigo-500/20' :
                                                'border-2 border-slate-600'
                                            }`}>
                                            {node.status === 'completed' && <div className="w-3 h-3 text-slate-950">✓</div>}
                                            {node.status === 'unlocked' && <div className="w-2 h-2 rounded-full bg-indigo-500"></div>}
                                            {node.status === 'locked' && <Lock className="w-3 h-3 text-slate-500" />}
                                        </div>
                                        <div>
                                            <p className={`text-sm ${node.status === 'completed' ? 'text-slate-400 line-through' : 'text-slate-200'} font-medium`}>
                                                {node.title}
                                            </p>
                                            <span className={`text-xs ${node.status === 'completed' ? 'text-emerald-400' :
                                                node.status === 'unlocked' ? 'text-indigo-400' :
                                                    'text-slate-500'
                                                } capitalize`}>
                                                {node.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                                {roadmap.nodes.length > 4 && (
                                    <div className="pt-2 text-center">
                                        <Link href="/dashboard/roadmap" className="text-xs text-indigo-400 hover:text-indigo-300">
                                            View Full Roadmap →
                                        </Link>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="text-center py-4">
                                <p className="text-sm text-slate-400 mb-4">You haven&apos;t generated a roadmap yet.</p>
                                <button className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 text-sm w-full transition-colors">
                                    Create My Path
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="bg-gradient-to-br from-purple-900/20 to-slate-900 border border-purple-500/20 rounded-2xl p-6 relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-lg font-bold text-white mb-2">Upgrade to Pro</h3>
                            <p className="text-sm text-slate-400 mb-4">Unlock unlimited AI mentorship and advanced projects.</p>
                            <button className="w-full py-2 bg-white text-slate-950 font-bold rounded-lg hover:bg-slate-200 transition-colors text-sm">
                                View Plans
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
