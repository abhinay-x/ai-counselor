from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from . import crud, models, schemas
from .dependencies import get_db
from .security import get_current_user

router = APIRouter()

@router.post("/onboarding/submit", response_model=schemas.Profile)
def submit_onboarding(profile: schemas.ProfileCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    # Check if a profile already exists for this user
    db_profile = crud.get_profile_by_user_id(db, user_id=current_user.id)
    if db_profile:
        raise HTTPException(status_code=400, detail="Onboarding already completed")
    
    # Create the new profile
    new_profile = crud.create_profile(db=db, profile=profile, user_id=current_user.id)
    
    # Update user's onboarding status
    crud.update_user_onboarding_status(db=db, user_id=current_user.id, status=True)
    
    return new_profile

@router.get("/profile/get", response_model=schemas.Profile)
def get_profile(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    profile = crud.get_profile_by_user_id(db, user_id=current_user.id)
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

@router.put("/profile/update", response_model=schemas.Profile)
def update_profile(profile: schemas.ProfileCreate, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    db_profile = crud.update_profile(db=db, profile=profile, user_id=current_user.id)
    if not db_profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return db_profile
