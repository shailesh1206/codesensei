"use client";

import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import {
    Mic, MicOff, Video, VideoOff, MessageSquare, BookOpen,
    Settings, Maximize, Minimize, Settings2, Play, Circle, CheckCircle2,
    Loader2, Sparkles, User, X, Clock, Target, HelpCircle, Code2
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { roadmapApi } from "@/lib/api";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

export default function ClassroomPage() {
    const params = useParams();
    const router = useRouter();
    const roadmapId = params.roadmapId as string;

    // UI State
    const [isLoading, setIsLoading] = useState(true);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isVideoMuted, setIsVideoMuted] = useState(true);
    const [activeTab, setActiveTab] = useState<'roadmap' | 'chat'>('roadmap');

    // Data State
    const [roadmap, setRoadmap] = useState<any>(null);
    const [activeModuleIdx, setActiveModuleIdx] = useState(0);

    // Audio Elements
    const audioRef = useRef<HTMLAudioElement>(null);
    const audioQueueRef = useRef<string[]>([]);

    // WebRTC State
    const [isSessionActive, setIsSessionActive] = useState(false);
    const [sessionError, setSessionError] = useState<string | null>(null);
    const [boardActions, setBoardActions] = useState<any[]>([]);

    const pcRef = useRef<RTCPeerConnection | null>(null);
    const dcRef = useRef<RTCDataChannel | null>(null);
    const audioStreamRef = useRef<MediaStream | null>(null);

    // Speech Recognition State (Simulation / Transcripts from WebRTC)
    const [isListening, setIsListening] = useState(false);
    const [interimTranscript, setInterimTranscript] = useState("");
    const [isAiThinking, setIsAiThinking] = useState(false);
    const [isAiSpeaking, setIsAiSpeaking] = useState(false);

    // Fetch Roadmap
    useEffect(() => {
        if (!roadmapId) return;

        const fetchRoadmap = async () => {
            try {
                // Fetch existing roadmap details
                const data = await roadmapApi.getRoadmapById(roadmapId);
                setRoadmap(data.roadmap || data.data || data); // handle standard vs custom wrapper
            } catch (error) {
                console.error("Failed to fetch roadmap:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRoadmap();
    }, [roadmapId]);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            setIsFullscreen(true);
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                setIsFullscreen(false);
            }
        }
    };

    // Initialize OpenAI Realtime WebRTC Session
    const startMentorshipSession = async () => {
        try {
            setSessionError(null);
            setIsAiThinking(true);
            console.log("Fetching Ephemeral Token for WebRTC...");

            const currentModule = roadmap?.modules?.[activeModuleIdx];
            
            const tokenResponse = await fetch('/api/openai/token', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    courseName: roadmap?.title || "Unknown",
                    roadmapTitle: roadmap?.title || "Unknown",
                    currentModuleTitle: currentModule?.title || "Unknown",
                    activeModuleIndex: activeModuleIdx || 0,
                    currentModuleDescription: currentModule?.description || ""
                })
            });

            if (!tokenResponse.ok) {
                throw new Error("Token generation failed");
            }

            const tokenData = await tokenResponse.json();
            const EPHEMERAL_KEY = tokenData.client_secret.value;

            console.log("Initializing RTCPeerConnection...");
            const pc = new RTCPeerConnection();

            // Set up to play remote audio from the model
            if (audioRef.current) {
                // We create a new blank stream to hold incoming tracks
                audioRef.current.srcObject = new MediaStream();
            }

            pc.ontrack = e => {
                if (audioRef.current && audioRef.current.srcObject) {
                    (audioRef.current.srcObject as MediaStream).addTrack(e.track);
                    audioRef.current.play().catch(e => console.error("Audio play failed:", e));
                }
            };

            // Add local audio track
            // Request hardware-level echo cancellation and noise suppression
            const ms = await navigator.mediaDevices.getUserMedia({
                audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
            });
            audioStreamRef.current = ms;
            pc.addTrack(ms.getTracks()[0]);
            setIsListening(true);

            // Set up data channel
            const dc = pc.createDataChannel("oai-events");
            
            dc.onopen = () => {
                setIsSessionActive(true);
                setIsAiThinking(false);
                console.log("WebRTC DataChannel Opened.");
                // We fire an initial event to make the AI speak first
                const initEvent = {
                    type: "conversation.item.create",
                    item: {
                        type: "message",
                        role: "user",
                        content: [{ type: "input_text", text: "Hello! Please start the first lesson now." }]
                    }
                };
                dc.send(JSON.stringify(initEvent));
                dc.send(JSON.stringify({ type: "response.create" }));
            };

            dc.onmessage = (e) => {
                try {
                    const realtimeEvent = JSON.parse(e.data);
                    
                    // Track AI Speech State intuitively
                    if (realtimeEvent.type === "response.audio.delta") {
                        setIsAiSpeaking(true);
                        setIsAiThinking(false);
                    }
                    if (realtimeEvent.type === "response.audio.done" || realtimeEvent.type === "response.done") {
                        setIsAiSpeaking(false);
                    }
                    
                    // Handle AI calling the update_classboard tool
                    if (realtimeEvent.type === "response.function_call_arguments.done") {
                        if (realtimeEvent.name === "update_classboard") {
                            const args = JSON.parse(realtimeEvent.arguments);
                            if (args.actions) {
                                setBoardActions(prev => [...prev, ...args.actions]);
                            }
                        }
                    }

                    // Handle User Voice Input Transcriptions
                    if (realtimeEvent.type === "conversation.item.input_audio_transcription.completed") {
                        const userText = realtimeEvent.transcript;
                        if (userText && userText.trim().length > 0) {
                            setBoardActions(prev => [...prev, { type: "student_spoken", content: userText }]);
                            setInterimTranscript(userText);
                            setTimeout(() => setInterimTranscript(""), 4000);
                            setIsAiThinking(true);
                        }
                    }

                    // Handle AI's own text transcript (for debugging or logs)
                    if (realtimeEvent.type === "response.audio_transcript.done") {
                        const aiText = realtimeEvent.transcript;
                        if (aiText) {
                            setBoardActions(prev => [...prev, { type: "speak", content: aiText }]);
                        }
                    }
                } catch (err) {
                    console.error("Failed to parse RTC Message", err);
                }
            };

            const offer = await pc.createOffer();
            await pc.setLocalDescription(offer);

            const baseUrl = "https://api.openai.com/v1/realtime";
            const model = "gpt-4o-realtime-preview-2024-12-17";
            const sdpResponse = await fetch(`${baseUrl}?model=${model}`, {
                method: "POST",
                body: offer.sdp,
                headers: {
                    Authorization: `Bearer ${EPHEMERAL_KEY}`,
                    "Content-Type": "application/sdp"
                },
            });

            if (!sdpResponse.ok) {
                throw new Error("Failed to connect to OpenAI WebRTC server. Check your token.");
            }

            const answer = {
                type: "answer",
                sdp: await sdpResponse.text(),
            };
            await pc.setRemoteDescription(answer as any);

            pcRef.current = pc;
            dcRef.current = dc;

        } catch (error: any) {
            console.error("Failed to start WebRTC session:", error);
            setSessionError(error?.message || String(error));
            setIsSessionActive(false);
            setIsAiThinking(false);
        }
    };

    // Clean up connections
    useEffect(() => {
        return () => {
            if (pcRef.current) pcRef.current.close();
            if (audioStreamRef.current) {
                audioStreamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const toggleMicrophone = () => {
        if (!audioStreamRef.current) return;
        
        const audioTrack = audioStreamRef.current.getAudioTracks()[0];
        if (audioTrack) {
            audioTrack.enabled = !audioTrack.enabled;
            setIsListening(audioTrack.enabled);
        }
    };

    if (isLoading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-slate-950">
                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            </div>
        );
    }

    return (
        <div className="h-screen w-full bg-slate-950 flex flex-col md:flex-row overflow-hidden relative">

            {/* LEFT PANEL: The AI Mentor */}
            <div className="relative w-full md:w-1/2 lg:w-[55%] h-1/2 md:h-full bg-black border-r border-slate-800 flex flex-col">

                {/* Header Overlay */}
                <div className="absolute top-0 inset-x-0 p-4 bg-gradient-to-b from-black/80 to-transparent z-10 flex justify-between items-center pointer-events-none">
                    <div className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                        <span className="text-white/90 font-medium text-sm drop-shadow-md">Live Mentorship Session</span>
                    </div>
                </div>

                {/* Floating Exit Button */}
                <button
                    onClick={() => router.push(`/dashboard/roadmaps?id=${roadmapId}`)}
                    className="absolute top-4 right-4 z-20 p-2.5 bg-black/40 hover:bg-black/60 border border-white/10 rounded-full backdrop-blur-md text-white/70 hover:text-white transition-all shadow-lg pointer-events-auto group"
                    title="Exit Classroom"
                >
                    <X className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>

                {/* AI Conversation Container */}
                <div className="flex-1 relative overflow-hidden group flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-slate-900 to-black z-0" />

                    {/* Hidden Audio Element for WebRTC Data */}
                    <audio ref={audioRef} autoPlay playsInline className="hidden" />

                    {isSessionActive && (
                        <div className="absolute inset-0 z-10 flex flex-col animate-in fade-in duration-700 bg-slate-950">
                            {/* Classboard Header / Mentor Status */}
                            <div className="h-16 border-b border-slate-800/60 px-6 flex items-center justify-between shrink-0 bg-slate-900/50 backdrop-blur-md">
                                <div className="flex items-center gap-3">
                                    <div className="flex bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1.5 items-center gap-2">
                                        <div className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                                        </div>
                                        <span className="text-xs font-semibold text-indigo-300 tracking-wide uppercase">Yukti Listening</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Code2 className="w-4 h-4 text-slate-500" />
                                    <span className="text-slate-400 font-medium text-sm">Interactive Classboard</span>
                                </div>
                            </div>

                            {/* Classboard Workspace */}
                            <div className="flex-1 p-8 relative overflow-hidden bg-slate-950">
                                {/* Grid Pattern */}
                                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

                                {/* Faint glowing orb in background */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

                                <div className="relative h-full w-full border border-slate-800/60 rounded-2xl bg-slate-900/40 backdrop-blur-sm shadow-2xl flex flex-col overflow-hidden">
                                    {/* Toolbar Mock */}
                                    <div className="h-10 border-b border-slate-800/60 flex items-center px-4 bg-slate-950/80">
                                        <div className="flex gap-2 items-center">
                                            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                                            <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50" />
                                            <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50" />
                                        </div>
                                        <div className="mx-auto flex gap-6 text-slate-500 text-xs font-medium">
                                            <span className="text-indigo-400 cursor-pointer">workspace.ts</span>
                                            <span className="hover:text-slate-300 cursor-pointer transition-colors">diagram.drawio</span>
                                            <span className="hover:text-slate-300 cursor-pointer transition-colors">notes.md</span>
                                        </div>
                                    </div>

                                    {/* Dynamic Board Actions Content */}
                                    <div className="flex-1 p-6 flex flex-col relative z-10 overflow-y-auto space-y-4">
                                        {boardActions.length === 0 ? (
                                            <div className="flex-1 flex items-center justify-center">
                                                <div className="text-center space-y-5 animate-in slide-in-from-bottom-4 duration-1000">
                                                    <div className="inline-flex w-20 h-20 rounded-3xl border border-indigo-500/20 bg-indigo-500/5 items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.1)] mb-2">
                                                        <Sparkles className="w-10 h-10 text-indigo-400" />
                                                    </div>
                                                    <h3 className="text-2xl font-semibold text-white tracking-tight">Classboard Ready</h3>
                                                    <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
                                                        You are now connected to Yukti. Your mentor will dictate and project code, diagrams, and notes seamlessly onto this workspace.
                                                    </p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="space-y-6 max-w-4xl mx-auto w-full pb-20">
                                                {boardActions.map((action, idx) => {
                                                    // Only animate the very latest incoming actions
                                                    const isLatest = idx >= boardActions.length - 2;
                                                    const easeClass = isLatest ? "animate-in slide-in-from-bottom-2 fade-in duration-500" : "";

                                                    if (action.type === "write_title") {
                                                        return <h2 key={idx} className={cn("text-3xl font-bold text-white tracking-tight", easeClass)}>{action.content}</h2>;
                                                    }
                                                    if (action.type === "write_text") {
                                                        return <p key={idx} className={cn("text-slate-300 leading-relaxed text-lg", easeClass)}>{action.content}</p>;
                                                    }
                                                    if (action.type === "write_code_line") {
                                                        return (
                                                            <div key={idx} className={cn("bg-slate-900 border border-slate-700/50 p-4 rounded-xl font-mono text-sm text-emerald-400 shadow-inner", easeClass)}>
                                                                <code>{action.content}</code>
                                                            </div>
                                                        )
                                                    }
                                                    if (action.type === "draw_box") {
                                                        return (
                                                            <div key={idx} className={cn("border-2 border-indigo-500/50 bg-indigo-500/10 rounded-2xl p-6 flex items-center justify-center text-indigo-300 font-medium", easeClass)}>
                                                                [Diagram Box: {action.label}]
                                                            </div>
                                                        )
                                                    }
                                                    if (action.type === "draw_circle") {
                                                        return (
                                                            <div key={idx} className={cn("border-2 border-rose-500/50 bg-rose-500/10 rounded-full w-40 h-40 mx-auto flex items-center justify-center text-rose-300 font-medium text-center", easeClass)}>
                                                                [Diagram Circle: {action.label}]
                                                            </div>
                                                        )
                                                    }
                                                    if (action.type === "ask_question") {
                                                        return (
                                                            <div key={idx} className={cn("border-l-4 border-amber-500 bg-amber-500/10 p-5 rounded-r-xl", easeClass)}>
                                                                <div className="flex items-start gap-4">
                                                                    <HelpCircle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                                                                    <p className="text-amber-200 text-lg font-medium">{action.content}</p>
                                                                </div>
                                                            </div>
                                                        )
                                                    }
                                                    return null;
                                                })}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {!isSessionActive && (
                        <div className="absolute inset-0 flex items-center justify-center z-10 flex-col">
                            <div className="w-32 h-32 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 relative">
                                <div className="absolute inset-0 rounded-full border border-indigo-500/30 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
                                <Mic className="w-10 h-10 text-indigo-400" />
                            </div>
                            <h3 className="text-white text-xl font-medium tracking-tight mb-2">Ready to Start?</h3>
                            <p className="text-slate-400 w-2/3 text-center mb-6">Talk directly with the AI Mentor using your microphone. Make sure your environment is quiet.</p>
                            <button
                                onClick={startMentorshipSession}
                                className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/20"
                            >
                                Start Conversation
                            </button>
                            {sessionError && (
                                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg max-w-sm text-center">
                                    <p className="text-red-400 text-sm font-medium">Connection Error: {sessionError}</p>
                                    <p className="text-red-400/80 text-xs mt-1">Please ensure you have restarted your Next.js dev server after adding the API key.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Control Bar */}
                <div className="h-20 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800 px-6 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="px-4 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50">
                            <span className="text-slate-300 font-medium text-sm">
                                {roadmap?.title || "Classroom Session"}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleMicrophone}
                            className={cn(
                                "p-3 rounded-full transition-all relative overflow-hidden",
                                !isListening
                                    ? "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                                    : "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30"
                            )}>
                            {!isListening ? <MicOff className="w-5 h-5 relative z-10" /> : (
                                <>
                                    <span className="absolute inset-0 bg-emerald-400/20 rounded-full animate-ping" />
                                    <Mic className="w-5 h-5 relative z-10" />
                                </>
                            )}
                        </button>
                        <button
                            onClick={() => setIsVideoMuted(!isVideoMuted)}
                            className={cn(
                                "p-3 rounded-full transition-all",
                                isVideoMuted
                                    ? "bg-slate-800 text-slate-400 hover:bg-slate-700"
                                    : "bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30"
                            )}>
                            {isVideoMuted ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                        </button>
                        <button className="p-3 rounded-full bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white transition-all ml-2">
                            <Settings2 className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleFullscreen}
                            className="p-3 rounded-full bg-slate-800/50 text-slate-400 hover:bg-slate-700 hover:text-white transition-all"
                        >
                            {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* RIGHT PANEL: Roadmap / Resources */}
            <div className="w-full md:w-1/2 lg:w-[45%] h-1/2 md:h-full bg-slate-950 flex flex-col">

                {/* Tabs */}
                <div className="flex p-4 gap-2 border-b border-slate-800/60 bg-slate-900/20 shrink-0">
                    <button
                        onClick={() => setActiveTab('roadmap')}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex-1 justify-center",
                            activeTab === 'roadmap'
                                ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-sm"
                                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
                        )}>
                        <BookOpen className="w-4 h-4" />
                        Roadmap Outline
                    </button>
                    <button
                        onClick={() => setActiveTab('chat')}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex-1 justify-center",
                            activeTab === 'chat'
                                ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-sm"
                                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent"
                        )}>
                        <MessageSquare className="w-4 h-4" />
                        Live Transcript
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-800">
                    {activeTab === 'roadmap' && (
                        <div className="space-y-6">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-white tracking-tight mb-2">
                                    {roadmap?.title || "Loading Title..."}
                                </h2>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    {roadmap?.description || "Follow along with your virtual mentor. They will guide you through each module and pause to answer questions."}
                                </p>
                            </div>

                            <div className="space-y-4">
                                {roadmap?.modules?.map((mod: any, idx: number) => {
                                    const isActive = idx === activeModuleIdx;

                                    return (
                                        <div
                                            key={idx}
                                            onClick={() => setActiveModuleIdx(idx)}
                                            className={cn(
                                                "rounded-2xl border p-5 transition-all cursor-pointer",
                                                isActive
                                                    ? "bg-indigo-500/5 border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.05)]"
                                                    : "bg-slate-900/40 border-slate-800 hover:bg-slate-800/50"
                                            )}
                                        >
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={cn(
                                                        "w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0",
                                                        isActive ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/25" : "bg-slate-800 text-slate-400"
                                                    )}>
                                                        {idx + 1}
                                                    </div>
                                                    <div>
                                                        <h3 className={cn("font-medium", isActive ? "text-indigo-300" : "text-slate-200")}>
                                                            {mod.title}
                                                        </h3>
                                                        <span className="text-xs text-slate-500 font-medium tracking-wide uppercase">
                                                            {mod.week}
                                                        </span>
                                                    </div>
                                                </div>
                                                {isActive ? (
                                                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                                                        Current
                                                    </div>
                                                ) : (
                                                    <CheckCircle2 className="w-5 h-5 text-slate-700" />
                                                )}
                                            </div>

                                            {isActive && (
                                                <div className="pt-4 border-t border-slate-800/60 mt-4 space-y-6 animate-in slide-in-from-top-2 duration-300">
                                                    {/* Topics Container */}
                                                    <div className="space-y-4">
                                                        {mod.topics?.map((topic: any, tIdx: number) => (
                                                            <div key={tIdx} className="bg-slate-950/50 border border-slate-800/60 p-5 rounded-xl space-y-4 flex flex-col">
                                                                <div className="flex items-center justify-between">
                                                                    <div className="flex items-center gap-2">
                                                                        <Play className="w-4 h-4 text-indigo-400 shrink-0" />
                                                                        <h4 className="font-bold text-white text-lg">{topic.name}</h4>
                                                                    </div>
                                                                    {topic.estimatedTime && (
                                                                        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md shrink-0">
                                                                            <Clock className="w-3 h-3" />
                                                                            {topic.estimatedTime}
                                                                        </div>
                                                                    )}
                                                                </div>

                                                                {topic.description && (
                                                                    <p className="text-sm text-slate-400 leading-relaxed pl-6">
                                                                        {topic.description}
                                                                    </p>
                                                                )}

                                                                {/* Subtopics */}
                                                                {topic.subtopics && topic.subtopics.length > 0 && (
                                                                    <div className="pl-6 space-y-3 pt-2">
                                                                        {topic.subtopics.map((sub: string, sIdx: number) => (
                                                                            <div key={sIdx} className="text-sm text-slate-300 flex items-start gap-3 bg-slate-900/40 p-3 rounded-lg border border-slate-800/50">
                                                                                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 shrink-0 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                                                                                <span className="leading-relaxed">{sub}</span>
                                                                            </div>
                                                                        ))}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {activeTab === 'chat' && (
                        <div className="h-full flex flex-col justify-end space-y-4">

                            <div className="flex-1 overflow-y-auto space-y-5 px-2 py-4 scrollbar-thin scrollbar-thumb-slate-800">
                                {boardActions.filter(a => a.type === "speak" || a.type === "student_spoken").length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-slate-500">
                                        <MessageSquare className="w-8 h-8 mb-3 opacity-20" />
                                        <p className="text-sm">No conversation logged yet.</p>
                                    </div>
                                ) : (
                                    boardActions.map((action, idx) => {
                                        if (action.type === "speak") {
                                            return (
                                                <div key={idx} className="flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                                    <div className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 flex justify-center items-center shrink-0 border border-slate-700">
                                                        <Sparkles className="w-4 h-4" />
                                                    </div>
                                                    <div className="bg-slate-800 border border-slate-700 rounded-2xl rounded-tl-sm p-4 max-w-[85%]">
                                                        <p className="text-sm text-slate-200 leading-relaxed">
                                                            {action.content}
                                                        </p>
                                                    </div>
                                                </div>
                                            )
                                        }
                                        if (action.type === "student_spoken") {
                                            return (
                                                <div key={idx} className="flex gap-3 flex-row-reverse animate-in fade-in slide-in-from-bottom-2 duration-300">
                                                    <div className="w-8 h-8 rounded-full bg-slate-700 text-slate-300 flex justify-center items-center shrink-0">
                                                        <User className="w-4 h-4" />
                                                    </div>
                                                    <div className="bg-indigo-600 border border-indigo-500 rounded-2xl rounded-tr-sm p-4 max-w-[85%] shadow-lg shadow-indigo-500/10">
                                                        <p className="text-sm text-white leading-relaxed">
                                                            {action.content}
                                                        </p>
                                                    </div>
                                                </div>
                                            )
                                        }
                                        return null;
                                    })
                                )}
                                {isAiThinking && (
                                    <div className="flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                        <div className="w-8 h-8 rounded-full bg-slate-800 text-indigo-400 flex justify-center items-center shrink-0 border border-slate-700">
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                        </div>
                                        <div className="bg-slate-800 border border-slate-700 rounded-2xl rounded-tl-sm p-4 max-w-[85%]">
                                            <div className="flex space-x-1.5 items-center h-5">
                                                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                                <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="pt-2 relative shrink-0">
                                {interimTranscript && (
                                    <div className="absolute bottom-full left-0 right-0 mb-4 px-2 z-20">
                                        <div className="bg-slate-800/80 border border-slate-700 rounded-xl p-3 backdrop-blur-md shadow-lg animate-in slide-in-from-bottom-2">
                                            <p className="text-sm text-slate-300 italic animate-pulse">
                                                "{interimTranscript}"
                                            </p>
                                        </div>
                                    </div>
                                )}
                                <div className="absolute inset-x-0 bottom-full bg-gradient-to-t from-slate-950 to-transparent h-12 pointer-events-none" />
                                <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
                                    <button
                                        onClick={toggleMicrophone}
                                        className={cn(
                                            "p-3 rounded-xl shadow-lg transition-all relative overflow-hidden shrink-0",
                                            !isListening
                                                ? "bg-rose-500/20 text-rose-500 hover:bg-rose-500/30"
                                                : "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 hover:scale-105"
                                        )}
                                    >
                                        {!isListening ? <MicOff className="w-5 h-5 relative z-10" /> : (
                                            <>
                                                <span className="absolute inset-0 bg-emerald-400/20 rounded-full animate-ping" />
                                                <Mic className="w-5 h-5 relative z-10" />
                                            </>
                                        )}
                                    </button>
                                    <div className="flex-1 text-sm text-slate-400 px-2 italic select-none">
                                        {isAiSpeaking ? (
                                            "Yukti is speaking..."
                                        ) : !isListening ? (
                                            "Tap the microphone icon to unmute..."
                                        ) : (
                                            "Microphone active. Talk freely!"
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
}
