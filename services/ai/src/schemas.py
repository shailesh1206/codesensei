from pydantic import BaseModel
from typing import List, Optional

class MentorChatRequest(BaseModel):
    user_id: str
    message: str
    context: Optional[dict] = None

class MentorChatResponse(BaseModel):
    success: bool
    reply: str
    action: Optional[str] = None # e.g., "spotlight_roadmap", "show_skills"
    data: Optional[dict] = None

class OnboardingStep(BaseModel):
    step_id: int
    title: str
    mentor_dialogue: str
    spotlight_target: Optional[str] = None # CSS selector or component ID
    expected_answer_type: str # "text" or "choice"
    choices: Optional[List[str]] = None
