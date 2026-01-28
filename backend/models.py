from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, Enum
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import ARRAY

from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    stage = Column(Integer, default=1)
    onboarding_complete = Column(Boolean, default=False)

    profile = relationship("Profile", back_populates="owner", uselist=False)
    shortlist = relationship("Shortlist", back_populates="owner")
    tasks = relationship("Task", back_populates="owner")

class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    education_level = Column(String)
    major = Column(String)
    grad_year = Column(Integer)
    gpa = Column(Float, nullable=True)
    intended_degree = Column(String)
    field = Column(String)
    intake_year = Column(Integer)
    countries = Column(ARRAY(String))
    budget_min = Column(Integer)
    budget_max = Column(Integer)
    funding_type = Column(String)
    ielts_status = Column(String)
    gre_status = Column(String)
    sop_status = Column(String)

    owner = relationship("User", back_populates="profile")

class University(Base):
    __tablename__ = "universities"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    country = Column(String)
    avg_cost = Column(Integer)
    min_gpa = Column(Float)
    difficulty = Column(Enum("Dream", "Target", "Safe", name="difficulty_levels"))

class Shortlist(Base):
    __tablename__ = "shortlists"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    university_id = Column(Integer, ForeignKey("universities.id"))
    locked = Column(Boolean, default=False)

    owner = relationship("User", back_populates="shortlist")
    university = relationship("University")

class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String)
    completed = Column(Boolean, default=False)
    auto_generated = Column(Boolean, default=False)

    owner = relationship("User", back_populates="tasks")
