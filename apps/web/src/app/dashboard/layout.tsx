"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    BookOpen,
    Terminal,
    Settings,
    LogOut,
    Menu,
    X,
    Code2,
    Bell,
    Search,
    Shield,
    Map,
    PlusCircle,
    Star,
    BrainCircuit,
    ChevronDown,
    ChevronRight,
    Trophy,
    Target,
    BarChart3
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import AIMentor from "@/components/mentor/AIMentor";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, loading, logout, isAuthenticated } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [openMenus, setOpenMenus] = useState<string[]>(["learning-roadmaps"]);

    const toggleMenu = (menuId: string) => {
        setOpenMenus(prev =>
            prev.includes(menuId)
                ? prev.filter(id => id !== menuId)
                : [...prev, menuId]
        );
    };

    // Debug: Check if sidebar is rendering
    useEffect(() => {
        console.log("DashboardLayout state:", { isAuthenticated, loading, user: user?.email, isSidebarOpen, pathname });
    }, [isAuthenticated, loading, user, isSidebarOpen, pathname]);

    useEffect(() => {
        if (!loading && !isAuthenticated) {
            router.push("/login");
        }
    }, [loading, isAuthenticated, router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    // fallback if not authenticated but hasn't redirected yet
    if (!isAuthenticated) return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
            Authenticating...
        </div>
    );

    const mainNavigation = [
        { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    ];

    const exploreNavigation = [
        { name: "Learning Hub", href: "/dashboard/learning", icon: BookOpen },
        { name: "Career Paths", href: "/dashboard/roadmaps", icon: Target },
        { name: "My Roadmaps", href: "/dashboard/roadmaps/library", icon: Map },
        { name: "Saved Skills", href: "/dashboard/skills", icon: BrainCircuit },
        { name: "Progress Tracker", href: "/dashboard/progress", icon: BarChart3 },
    ];

    const settingsNavigation = [
        { name: "Security", href: "/dashboard/settings/security", icon: Shield },
        { name: "Settings", href: "/dashboard/settings", icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-slate-950 relative md:grid md:grid-cols-[16rem_1fr]">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 transition-transform duration-300 flex flex-col",
                    "md:static md:h-screen md:shrink-0 md:translate-x-0",
                    isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
                )}
            >
                <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <div className="bg-indigo-500/10 p-1.5 rounded-lg">
                            <Code2 className="h-5 w-5 text-indigo-500" />
                        </div>
                        <span className="font-bold text-white text-lg tracking-tight">CodeSensei</span>
                    </Link>
                    <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-slate-400 hover:text-white">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-8 overflow-y-auto">
                    {/* Main Section */}
                    <div className="space-y-1">
                        {mainNavigation.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                                            : "text-slate-400 hover:text-white hover:bg-slate-800"
                                    )}
                                >
                                    <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300")} />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Explore Section */}
                    <div className="space-y-1">
                        <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Explore</p>
                        {exploreNavigation.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    id={item.name.toLowerCase().replace(/\s+/g, '-')}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                                            : "text-slate-400 hover:text-white hover:bg-slate-800"
                                    )}
                                >
                                    <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300")} />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Settings Section */}
                    <div className="space-y-1">
                        <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">System</p>
                        {settingsNavigation.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                                        isActive
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                                            : "text-slate-400 hover:text-white hover:bg-slate-800"
                                    )}
                                >
                                    <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300")} />
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 w-full transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="min-w-0 flex flex-col relative no-scrollbar">
                {/* Top Header */}
                <header className="bg-slate-900/50 backdrop-blur-md border-b border-slate-800 h-16 shrink-0 flex items-center px-4 sm:px-6 sticky top-0 z-30">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 mr-2"
                    >
                        <Menu className="w-6 h-6" />
                    </button>

                    <div className="flex-1 max-w-xl hidden md:block">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Search lessons, challenges, or docs..."
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent"
                            />
                        </div>
                    </div>

                    <div className="ml-auto flex items-center gap-4">
                        <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-slate-900" />
                        </button>
                        <div className="flex items-center gap-3 pl-2">
                            <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                                {user?.full_name?.charAt(0) || user?.email?.charAt(0) || "U"}
                            </div>
                            <span className="text-sm font-medium text-slate-300 hidden sm:block">
                                {user?.full_name || user?.email?.split('@')[0]}
                            </span>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto scroll-smooth relative">
                    {children}
                </main>

                {/* AI Mentor Global Instance */}
                <AIMentor />
            </div>
        </div>
    );
}
