from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from . import crud, models, schemas
from .dependencies import get_db
from .security import get_current_user

router = APIRouter()

@router.get("/all", response_model=List[schemas.University])
def read_universities(
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_user)
):
    universities = crud.get_universities(db, skip=skip, limit=limit)
    return universities

@router.post("/{university_id}/shortlist", response_model=schemas.Shortlist)
def shortlist_university(
    university_id: int, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_user)
):
    # Check if university exists
    uni = crud.get_university(db, university_id=university_id)
    if not uni:
        raise HTTPException(status_code=404, detail="University not found")
    
    # Check if already shortlisted
    existing = crud.get_shortlist_item(db, user_id=current_user.id, university_id=university_id)
    if existing:
        return existing
        
    return crud.create_shortlist(db, user_id=current_user.id, university_id=university_id)

@router.post("/{university_id}/lock", response_model=schemas.Shortlist)
def lock_university(
    university_id: int, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_user)
):
    # Locking logic
    uni = crud.get_university(db, university_id=university_id)
    if not uni:
        raise HTTPException(status_code=404, detail="University not found")
    
    locked_item = crud.lock_university(db, user_id=current_user.id, university_id=university_id)
    
    # Auto-generate tasks
    default_tasks = [
        "Draft Statement of Purpose (SOP)",
        "Request Letters of Recommendation",
        "Prepare Financial Documents",
        "Register for Visa Interview"
    ]
    
    for task_title in default_tasks:
        # Check if task already exists (optional, keeping simple)
        crud.create_task(db, schemas.TaskCreate(title=task_title, auto_generated=True), user_id=current_user.id)
        
    return locked_item

@router.get("/shortlist", response_model=List[schemas.Shortlist])
def get_shortlist(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    return crud.get_user_shortlist(db, user_id=current_user.id)
