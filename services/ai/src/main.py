import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from openai import AsyncOpenAI
from dotenv import load_dotenv
from .schemas import MentorChatRequest, MentorChatResponse, OnboardingStep

load_dotenv()

app = FastAPI(title="CodeSensei AI Mentor Service")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to dashboard URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize OpenAI
api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    print("WARNING: OPENAI_API_KEY not found. AI Mentor will only respond with fallback/onboarding steps.")
    client = None
else:
    client = AsyncOpenAI(api_key=api_key)

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "ai-mentor"}

@app.post("/mentor/chat", response_model=MentorChatResponse)
async def mentor_chat(request: MentorChatRequest):
    if not client:
        return MentorChatResponse(
            success=False,
            reply="My brain (OpenAI API) is not connected right now. Please set the API key in my config!"
        )
    try:
        # Specialized Mentor Instruction
        system_prompt = """
        You are 'Sensei', a premium AI Career Mentor for the CodeSensei platform. 
        Your tone is professional, encouraging, and human-like. 
        You guide users through their learning journey. 
        Keep responses concise but insightful.
        Current User Context: {context}
        """.format(context=request.context)

        response = await client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": request.message}
            ],
            temperature=0.7,
            max_tokens=200
        )

        reply = response.choices[0].message.content
        
        return MentorChatResponse(
            success=True,
            reply=reply
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/mentor/onboarding/steps")
async def get_onboarding_steps():
    # Predefined guided walkthrough steps
    return [
        {
            "step_id": 1,
            "title": "Welcome",
            "mentor_dialogue": "Hi there! I'm your AI Mentor. Welcome to CodeSensei! I'm here to help you navigate your career path with precision.",
            "spotlight_target": None,
            "expected_answer_type": "text"
        },
        {
            "step_id": 2,
            "title": "Learning Hub",
            "mentor_dialogue": "Let's start here. The Learning Hub is where you can explore curated topics and start new paths.",
            "spotlight_target": "#learning-hub",
            "expected_answer_type": "text"
        },
        {
            "step_id": 3,
            "title": "Roadmaps",
            "mentor_dialogue": "Your saved and personalized roadmaps will live right here. It's your control center for progress.",
            "spotlight_target": "#my-roadmaps",
            "expected_answer_type": "text"
        }
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
