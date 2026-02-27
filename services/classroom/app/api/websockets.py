import json
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.services.openai_service import generate_teaching_actions, generate_tts_audio_base64
import copy

router = APIRouter()

class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []
        # Basic in-memory history storage per session for now
        self.session_histories = {}

    async def connect(self, websocket: WebSocket, session_id: str):
        await websocket.accept()
        self.active_connections.append(websocket)
        self.session_histories[session_id] = []

    def disconnect(self, websocket: WebSocket, session_id: str):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
        if session_id in self.session_histories:
            del self.session_histories[session_id]

    async def send_personal_message(self, message: str, websocket: WebSocket):
        await websocket.send_text(message)

manager = ConnectionManager()

@router.websocket("/classroom/{session_id}")
async def classroom_websocket(websocket: WebSocket, session_id: str):
    await manager.connect(websocket, session_id)
    try:
        # Initial Welcome Visual
        welcome_payload = {
            "lesson_stage": "connected",
            "actions": [
                {"type": "write_title", "content": f"Classroom Session {session_id}"},
                {"type": "write_text", "content": "Waiting for mentor to join..."}
            ]
        }
        await manager.send_personal_message(json.dumps(welcome_payload), websocket)
        
        # 1. Wait for Context Update packet from Frontend React
        data_str = await websocket.receive_text()
        try:
            data = json.loads(data_str)
            if data.get("type") == "context_update":
                course = data.get("course", "")
                module = data.get("module", "")
                desc = data.get("description", "")
                
                context_msg = f"System Update: The student is taking the course '{course}'. Currently learning module: '{module}'. Module description: '{desc}'."
                print(f"[{session_id}] Initializing Session Context: {context_msg}")
                
                # Store context
                history = manager.session_histories.get(session_id, [])
                history.append({"role": "system", "content": context_msg})
        except:
            pass # Fallback if no valid context provided

        # Trigger First Teacher Greeting
        print(f"[{session_id}] Generating Initial Greeting...")
        history = manager.session_histories.get(session_id, [])
        first_prompt = "The student has just entered the classroom. Greet them enthusiastically as their mentor in 1 short sentence, and ask them if they are ready to begin the first lesson."
        
        print(f"[{session_id}] History size before first prompt: {len(json.dumps(history))} chars")
        initial_ai_response = await generate_teaching_actions(first_prompt, history)
        
        if "actions" in initial_ai_response:
            for action in initial_ai_response["actions"]:
                if action.get("type") == "speak" and "content" in action:
                    print(f"[{session_id}] Generating TTS for initial greeting: {action['content']}")
                    audio_b64 = await generate_tts_audio_base64(action["content"])
                    action["audio_base64"] = audio_b64

        await manager.send_personal_message(json.dumps(initial_ai_response), websocket)
        history.append({"role": "system", "content": f"System event: {first_prompt}"})
        
        # Strip base64 audio before saving to history to prevent token explosion
        history_response = copy.deepcopy(initial_ai_response)
        if "actions" in history_response:
            for action in history_response["actions"]:
                if "audio_base64" in action:
                    del action["audio_base64"]
                    
        history.append({"role": "assistant", "content": json.dumps(history_response)})

        
        while True:
            # 1. Wait for Student Input (Expected as JSON {"text": "hello"})
            data_str = await websocket.receive_text()
            try:
                data = json.loads(data_str)
                # Handle special context update events silently
                if data.get("type") == "context_update":
                    course = data.get("course", "")
                    module = data.get("module", "")
                    desc = data.get("description", "")
                    
                    context_msg = f"System Update: The student is taking the course '{course}'. Currently learning module: '{module}'. Module description: '{desc}'."
                    print(f"[{session_id}] Received Context: {context_msg}")
                    
                    # Store silently in history without triggering a full LLM response
                    history = manager.session_histories.get(session_id, [])
                    history.append({"role": "system", "content": context_msg})
                    continue # Skip the rest of the generation for this silent event
                    
                user_message = data.get("text", "")
            except:
                user_message = data_str

            print(f"[{session_id}] Student: {user_message}")

            # 2. Get AI Mentorship Structured Actions
            history = manager.session_histories.get(session_id, [])
            print(f"[{session_id}] History size before chat: {len(json.dumps(history))} chars")
            ai_response = await generate_teaching_actions(user_message, history)
            
            # 3. Process actions for TTS
            if "actions" in ai_response:
                for action in ai_response["actions"]:
                    if action.get("type") == "speak" and "content" in action:
                        # Generate TTS audio and attach as base64
                        print(f"[{session_id}] Generating TTS for: {action['content']}")
                        audio_b64 = await generate_tts_audio_base64(action["content"])
                        action["audio_base64"] = audio_b64

            # 4. Stream Final Payload back to frontend
            await manager.send_personal_message(json.dumps(ai_response), websocket)
            
            # 5. Append to History
            history.append({"role": "user", "content": user_message})
            
            # Strip base64 audio before saving to history
            history_response = copy.deepcopy(ai_response)
            if "actions" in history_response:
                for action in history_response["actions"]:
                    if "audio_base64" in action:
                        del action["audio_base64"]
                        
            history.append({"role": "assistant", "content": json.dumps(history_response)})

    except WebSocketDisconnect:
        manager.disconnect(websocket, session_id)
        print(f"Client {session_id} disconnected")
    except Exception as e:
        print(f"Error in websocket loop for {session_id}: {e}")
        # Clean termination
        manager.disconnect(websocket, session_id)

