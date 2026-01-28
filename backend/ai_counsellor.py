from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from . import crud, models
from .dependencies import get_db
from .security import get_current_user

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str
    actions: list[str] = []

@router.post("/chat", response_model=ChatResponse)
def chat_with_counsellor(
    request: ChatRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    # Retrieve user context
    profile = crud.get_profile_by_user_id(db, current_user.id)
    shortlist = crud.get_user_shortlist(db, current_user.id)
    
    # Mock AI Logic (since no API key yet)
    user_msg = request.message.lower()
    
    response_text = "I am your AI Counsellor. "
    actions = []

    if not profile:
        return ChatResponse(response="Please complete your onboarding profile first so I can help you.", actions=[])

    if "recommend" in user_msg or "university" in user_msg:
        response_text += f"Based on your profile (GPA: {profile.gpa}, Budget: {profile.budget_max}), I recommend checking out universities in {', '.join(profile.countries)}. Arizona State University is a good 'Target' options."
        actions = ["check_recommendations"]
    
    elif "lock" in user_msg:
        response_text += "Locking a university is a big step! It will unlock your application checklist. Are you sure you want to proceed?"
        actions = ["confirm_lock"]
        
    else:
        response_text += "I can help you shortlist universities, explain requirements, or guide you through the application process. What do you need help with?"

    return ChatResponse(response=response_text, actions=actions)
