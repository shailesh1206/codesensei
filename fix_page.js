const fs = require('fs');
const file = 'apps/web/src/app/classroom/[roadmapId]/page.tsx';
let content = fs.readFileSync(file, 'utf8');

const replacement = `    // WebRTC State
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
            const sdpResponse = await fetch(\`\${baseUrl}?model=\${model}\`, {
                method: "POST",
                body: offer.sdp,
                headers: {
                    Authorization: \`Bearer \${EPHEMERAL_KEY}\`,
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
    };`;

const lines = content.split('\n');
const startIdx = lines.findIndex(l => l.includes('// Basic WebSocket State'));
let endIdx = lines.findIndex((l, i) => i > startIdx && l.includes('const toggleMicrophone = () => {'));
// Find the closing brace of toggleMicrophone
while (endIdx < lines.length && !lines[endIdx].includes('};') || (lines[endIdx].includes('};') && lines[endIdx-1].includes('6000'))) {
    if (lines[endIdx] === '    };') {
        break;
    }
    endIdx++;
}

lines.splice(startIdx, endIdx - startIdx + 1, replacement);
fs.writeFileSync(file, lines.join('\n'));
console.log('Successfully updated page.tsx with WebRTC integration!');
