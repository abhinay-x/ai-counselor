from sqlalchemy.orm import Session

from . import models, schemas
from .database import SessionLocal
from .security import get_password_hash


def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

def create_user(db: Session, user: schemas.UserCreate):
    hashed_password = get_password_hash(user.password)
    db_user = models.User(email=user.email, name=user.name, password_hash=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_profile_by_user_id(db: Session, user_id: int):
    return db.query(models.Profile).filter(models.Profile.user_id == user_id).first()

def create_profile(db: Session, profile: schemas.ProfileCreate, user_id: int):
    db_profile = models.Profile(**profile.dict(), user_id=user_id)
    db.add(db_profile)
    db.commit()
    db.refresh(db_profile)
    return db_profile

def update_user_onboarding_status(db: Session, user_id: int, status: bool):
    db_user = db.query(models.User).filter(models.User.id == user_id).first()
    if db_user:
        db_user.onboarding_complete = status
        db.commit()
        db.refresh(db_user)
    return db_user


def update_profile(db: Session, profile: schemas.ProfileCreate, user_id: int):
    db_profile = get_profile_by_user_id(db, user_id=user_id)
    if db_profile:
        for var, value in vars(profile).items():
            setattr(db_profile, var, value) if value else None
        db.commit()
        db.refresh(db_profile)
    return db_profile

# University Operations
def get_universities(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.University).offset(skip).limit(limit).all()

def get_university(db: Session, university_id: int):
    return db.query(models.University).filter(models.University.id == university_id).first()

# Shortlist Operations
def get_shortlist_item(db: Session, user_id: int, university_id: int):
    return db.query(models.Shortlist).filter(
        models.Shortlist.user_id == user_id, 
        models.Shortlist.university_id == university_id
    ).first()

def get_user_shortlist(db: Session, user_id: int):
    return db.query(models.Shortlist).filter(models.Shortlist.user_id == user_id).all()

def create_shortlist(db: Session, user_id: int, university_id: int):
    db_shortlist = models.Shortlist(user_id=user_id, university_id=university_id)
    db.add(db_shortlist)
    db.commit()
    db.refresh(db_shortlist)
    return db_shortlist

def lock_university(db: Session, user_id: int, university_id: int):
    # 1. Mark shortlist as locked
    shortlist_item = get_shortlist_item(db, user_id, university_id)
    if not shortlist_item:
        shortlist_item = create_shortlist(db, user_id, university_id)
    
    shortlist_item.locked = True
    
    # 2. Update User Stage to 'Finalizing/Applying' (e.g. Stage 3 or 4)
    # Assuming Stage 3 = Locked/Applying
    db_user = db.query(models.User).filter(models.User.id == user_id).first()
    if db_user:
        db_user.stage = 3 
    
    db.commit()
    db.refresh(shortlist_item)
    return shortlist_item

# Task Operations
def create_task(db: Session, task: schemas.TaskCreate, user_id: int):
    db_task = models.Task(**task.dict(), user_id=user_id)
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def get_user_tasks(db: Session, user_id: int):
    return db.query(models.Task).filter(models.Task.user_id == user_id).all()

def complete_task(db: Session, task_id: int, user_id: int):
    db_task = db.query(models.Task).filter(models.Task.id == task_id, models.Task.user_id == user_id).first()
    if db_task:
        db_task.completed = True
        db.commit()
        db.refresh(db_task)
    return db_task
