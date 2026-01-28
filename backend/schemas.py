from pydantic import BaseModel, EmailStr
from typing import List, Optional

# User schemas
class UserBase(BaseModel):
    email: EmailStr
    name: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    onboarding_complete: bool
    stage: int

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None


# Profile schemas
class ProfileBase(BaseModel):
    education_level: str
    major: str
    grad_year: int
    gpa: Optional[float] = None
    intended_degree: str
    field: str
    intake_year: int
    countries: List[str]
    budget_min: int
    budget_max: int
    funding_type: str
    ielts_status: str
    gre_status: str
    sop_status: str

class ProfileCreate(ProfileBase):
    pass

class Profile(ProfileBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

# University schemas
class UniversityBase(BaseModel):
    name: str
    country: str
    avg_cost: int
    min_gpa: float
    difficulty: str

class University(UniversityBase):
    id: int

    class Config:
        from_attributes = True

# Shortlist schemas
class ShortlistBase(BaseModel):
    university_id: int
    locked: bool = False

class ShortlistCreate(ShortlistBase):
    pass

class Shortlist(ShortlistBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

# Task schemas
class TaskBase(BaseModel):
    title: str
    completed: bool = False
    auto_generated: bool = False

class TaskCreate(TaskBase):
    pass

class Task(TaskBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True
