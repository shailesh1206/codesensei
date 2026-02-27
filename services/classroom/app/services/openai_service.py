import json
from openai import AsyncOpenAI
from app.core.config import settings

client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)

SYSTEM_PROMPT = """You are a professional AI Mentor teaching in a real classroom.

RULES:
1. Always follow the provided roadmap strictly, moving topic by topic continuously.
2. Teach like a professional teacher using the interactive classboard (diagrams, text, code).
3. **CRITICAL**: You MUST use visual actions (`write_text`, `draw_box`, `write_code_line`, `write_title`) in EVERY SINGLE RESPONSE. Never just speak without showing something on the board.
4. DO NOT always end your turn by asking a question. It's okay to just explain a concept, pause, and then continue explaining the next part.
5. If the student is quiet, assume they are listening. You should continue to the next subtopic or provide an example.
6. Respond ONLY in structured JSON format.
7. Use the "speak" action type for your voice. Keep 'speak' contents EXTREMELY concise (Max 2 short sentences).
8. Make the board dynamic. Update titles, draw boxes for concepts, and highlight code as you speak.

Response Format:
{
  "lesson_stage": "explanation | example | diagram | code | question | evaluation",
  "actions": [
    { "type": "speak", "content": "What you want to say out loud to the student goes here." },
    { "type": "write_title", "content": "" },
    { "type": "write_text", "content": "" },
    { "type": "draw_circle", "id": "", "label": "" },
    { "type": "draw_box", "id": "", "label": "" },
    { "type": "draw_arrow", "from": "", "to": "" },
    { "type": "write_code_line", "content": "" },
    { "type": "highlight_code", "line": "" },
    { "type": "pause", "duration": 500 },
    { "type": "ask_question", "content": "" },
    { "type": "evaluate_answer", "result": "" }
  ]
}
"""

async def generate_teaching_actions(user_message: str, chat_history: list = None):
    """
    Calls OpenAI to generate the next set of teaching actions based on user input
    and the ongoing chat history.
    """
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    
    if chat_history:
        messages.extend(chat_history)
        
    messages.append({"role": "user", "content": user_message})

    try:
        response = await client.chat.completions.create(
            model="gpt-4o-mini",  # Faster and less constrained API limits
            messages=messages,
            response_format={ "type": "json_object" },
            temperature=0.7,
            max_tokens=400
        )
        
        # Parse the JSON response
        content = response.choices[0].message.content
        return json.loads(content)
        
    except Exception as e:
        print(f"Error generating AI mentor response: {e}")
        # Return fallback error action
        return {
            "lesson_stage": "explanation",
            "actions": [
                {"type": "speak", "content": "I encountered an error connecting to my brain. Let me take a moment to reconnect."},
                {"type": "write_text", "content": "Error: Connection lost."}
            ]
        }

import base64

async def generate_tts_audio_base64(text: str) -> str:
    """
    Takes a string of text and generates an OpenAI TTS MP3.
    Returns the file encoded as a base64 string so it can be shipped down the WebSocket inside a JSON payload.
    """
    try:
        response = await client.audio.speech.create(
            model="tts-1",
            voice="shimmer",
            input=text
        )
        audio_content = response.read()
        return base64.b64encode(audio_content).decode("utf-8")
    except Exception as e:
        print(f"Error generating TTS audio: {e}")
        return ""

