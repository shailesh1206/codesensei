from sqlalchemy import Column, Integer, String, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, index=True) # Matching main system usually uses string IDs (Auth0/Firebase/UUID)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    level = Column(String, nullable=True) # Beginner, Intermediate, etc.

class Course(Base):
    __tablename__ = "courses"
    id = Column(String, primary_key=True, index=True)
    title = Column(String, nullable=False)

class Roadmap(Base):
    __tablename__ = "roadmaps"
    id = Column(String, primary_key=True, index=True)
    course_id = Column(String, ForeignKey("courses.id"), nullable=False)
    module_name = Column(String, nullable=False)
    submodule_name = Column(String, nullable=False)
    order_index = Column(Integer, nullable=False)

class Progress(Base):
    __tablename__ = "progress"
    user_id = Column(String, ForeignKey("users.id"), primary_key=True)
    submodule_id = Column(String, ForeignKey("roadmaps.id"), primary_key=True)
    status = Column(String, nullable=False) # e.g. "not_started", "in_progress", "completed"
    score = Column(Integer, nullable=True)
