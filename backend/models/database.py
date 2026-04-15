from flask_sqlalchemy import SQLAlchemy
from datetime import datetime, timezone
import json

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = "users"
    id            = db.Column(db.Integer, primary_key=True)
    name          = db.Column(db.String(120), nullable=False)
    email         = db.Column(db.String(200), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    role          = db.Column(db.String(20), nullable=False)   # student | professional
    target_role   = db.Column(db.String(120))
    domain        = db.Column(db.String(120))
    hours_per_week= db.Column(db.Integer, default=10)
    timeline_weeks= db.Column(db.Integer, default=12)
    created_at    = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    # Student-specific
    education_level = db.Column(db.String(80))
    year_of_study   = db.Column(db.String(20))
    branch          = db.Column(db.String(120))
    goal            = db.Column(db.String(80))   # placement|higher_studies|skill_dev

    # Professional-specific
    current_role    = db.Column(db.String(120))
    experience_years= db.Column(db.Integer)
    current_salary  = db.Column(db.Float)
    target_salary   = db.Column(db.Float)
    career_goal     = db.Column(db.String(80))   # switch|promotion|salary|upskill

    skills        = db.relationship("UserSkill",    back_populates="user", cascade="all,delete")
    progress      = db.relationship("CourseProgress",back_populates="user", cascade="all,delete")
    quiz_attempts = db.relationship("QuizAttempt",  back_populates="user", cascade="all,delete")
    roadmap_items = db.relationship("RoadmapItem",  back_populates="user", cascade="all,delete")

    def to_dict(self):
        return {
            "id": self.id, "name": self.name, "email": self.email,
            "role": self.role, "target_role": self.target_role,
            "domain": self.domain, "hours_per_week": self.hours_per_week,
            "timeline_weeks": self.timeline_weeks, "created_at": self.created_at.isoformat(),
            "education_level": self.education_level, "year_of_study": self.year_of_study,
            "branch": self.branch, "goal": self.goal,
            "current_role": self.current_role, "experience_years": self.experience_years,
            "current_salary": self.current_salary, "target_salary": self.target_salary,
            "career_goal": self.career_goal,
        }


class UserSkill(db.Model):
    __tablename__ = "user_skills"
    id         = db.Column(db.Integer, primary_key=True)
    user_id    = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    skill_name = db.Column(db.String(100), nullable=False)
    level      = db.Column(db.String(20), default="beginner")  # beginner|intermediate|advanced
    user       = db.relationship("User", back_populates="skills")


class Course(db.Model):
    __tablename__ = "courses"
    id          = db.Column(db.Integer, primary_key=True)
    title       = db.Column(db.String(300), nullable=False)
    provider    = db.Column(db.String(100))
    url         = db.Column(db.String(500))
    skills_json = db.Column(db.Text, default="[]")
    domain      = db.Column(db.String(100))
    difficulty  = db.Column(db.String(30))
    rating      = db.Column(db.Float, default=4.0)
    duration_hrs= db.Column(db.Float, default=10.0)
    is_free     = db.Column(db.Boolean, default=True)
    source_type = db.Column(db.String(30), default="dataset")  # dataset|live
    thumbnail   = db.Column(db.String(500))

    @property
    def skills(self):
        return json.loads(self.skills_json or "[]")

    def to_dict(self):
        return {
            "id": self.id, "title": self.title, "provider": self.provider,
            "url": self.url, "skills": self.skills, "domain": self.domain,
            "difficulty": self.difficulty, "rating": self.rating,
            "duration_hrs": self.duration_hrs, "is_free": self.is_free,
            "source_type": self.source_type, "thumbnail": self.thumbnail,
        }


class CourseProgress(db.Model):
    __tablename__ = "course_progress"
    id         = db.Column(db.Integer, primary_key=True)
    user_id    = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    course_id  = db.Column(db.Integer, db.ForeignKey("courses.id"), nullable=False)
    status     = db.Column(db.String(20), default="pending")  # pending|in_progress|completed
    progress_pct = db.Column(db.Integer, default=0)
    started_at = db.Column(db.DateTime)
    done_at    = db.Column(db.DateTime)
    user       = db.relationship("User", back_populates="progress")
    course     = db.relationship("Course")

    def to_dict(self):
        return {
            "id": self.id, "user_id": self.user_id,
            "course": self.course.to_dict() if self.course else None,
            "status": self.status, "progress_pct": self.progress_pct,
            "started_at": self.started_at.isoformat() if self.started_at else None,
            "done_at": self.done_at.isoformat() if self.done_at else None,
        }


class RoadmapItem(db.Model):
    __tablename__ = "roadmap_items"
    id         = db.Column(db.Integer, primary_key=True)
    user_id    = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    skill      = db.Column(db.String(100), nullable=False)
    level      = db.Column(db.String(30))      # beginner|intermediate|advanced
    order_idx  = db.Column(db.Integer, default=0)
    status     = db.Column(db.String(20), default="pending")
    week_target= db.Column(db.Integer)
    user       = db.relationship("User", back_populates="roadmap_items")

    def to_dict(self):
        return {
            "id": self.id, "skill": self.skill, "level": self.level,
            "order_idx": self.order_idx, "status": self.status, "week_target": self.week_target,
        }


class QuizAttempt(db.Model):
    __tablename__ = "quiz_attempts"
    id          = db.Column(db.Integer, primary_key=True)
    user_id     = db.Column(db.Integer, db.ForeignKey("users.id"), nullable=False)
    skill       = db.Column(db.String(100), nullable=False)
    score       = db.Column(db.Float, nullable=False)
    total_q     = db.Column(db.Integer, default=5)
    correct_q   = db.Column(db.Integer, default=0)
    attempted_at= db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))
    user        = db.relationship("User", back_populates="quiz_attempts")

    def to_dict(self):
        return {
            "id": self.id, "skill": self.skill, "score": self.score,
            "total_q": self.total_q, "correct_q": self.correct_q,
            "attempted_at": self.attempted_at.isoformat(),
        }
