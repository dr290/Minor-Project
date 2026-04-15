from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.database import db, User, UserSkill, Course, CourseProgress, RoadmapItem, QuizAttempt
from utils.recommender import analyze_gaps, get_recommendations, generate_quiz_groq
from datetime import datetime, timezone
import json

api_bp = Blueprint("api", __name__)


# ── SKILL GAP ANALYSIS ────────────────────────────────────────
@api_bp.route("/analyze", methods=["POST"])
@jwt_required()
def analyze():
    user = User.query.get(int(get_jwt_identity()))
    data = request.get_json()
    target_role  = data.get("target_role") or user.target_role or "Data Scientist"
    known_skills = data.get("known_skills") or [s.skill_name for s in user.skills]

    result = analyze_gaps(target_role, known_skills, user.role)

    # Persist roadmap
    RoadmapItem.query.filter_by(user_id=user.id).delete()
    for item in result["roadmap"]:
        db.session.add(RoadmapItem(
            user_id=user.id, skill=item["skill"],
            level=item["level"], order_idx=item["order"],
            week_target=item["week"], status="pending"
        ))
    if target_role and target_role != user.target_role:
        user.target_role = target_role
    db.session.commit()

    return jsonify(result), 200


# ── RECOMMENDATIONS ───────────────────────────────────────────
@api_bp.route("/recommendations", methods=["POST"])
@jwt_required()
def recommendations():
    user = User.query.get(int(get_jwt_identity()))
    data = request.get_json()
    gap_skills  = data.get("gap_skills", [])
    target_role = data.get("target_role") or user.target_role or ""

    if not gap_skills:
        known = [s.skill_name for s in user.skills]
        gap_result = analyze_gaps(target_role, known, user.role)
        gap_skills = gap_result["gap_skills"]

    result = get_recommendations(gap_skills, user.role, target_role)

    # Seed courses to DB if not present
    for c in result["courses"]:
        existing = Course.query.filter_by(title=c["title"]).first()
        if not existing:
            course = Course(
                title=c["title"], provider=c.get("provider"),
                url=c.get("url"), skills_json=json.dumps(c.get("skills", [])),
                domain=c.get("domain"), difficulty=c.get("difficulty"),
                rating=c.get("rating", 4.0), duration_hrs=c.get("duration_hrs", 10.0),
                is_free=c.get("is_free", True), source_type=c.get("source_type", "dataset"),
                thumbnail=c.get("thumbnail"),
            )
            db.session.add(course)
    db.session.commit()
    return jsonify(result), 200


# ── ROADMAP ───────────────────────────────────────────────────
@api_bp.route("/roadmap", methods=["GET"])
@jwt_required()
def get_roadmap():
    user = User.query.get(int(get_jwt_identity()))
    items = RoadmapItem.query.filter_by(user_id=user.id).order_by(RoadmapItem.order_idx).all()
    return jsonify({"roadmap": [i.to_dict() for i in items]}), 200


@api_bp.route("/roadmap/<int:item_id>/status", methods=["PUT"])
@jwt_required()
def update_roadmap_status(item_id):
    item = RoadmapItem.query.get_or_404(item_id)
    data = request.get_json()
    item.status = data.get("status", item.status)
    db.session.commit()
    return jsonify(item.to_dict()), 200


# ── COURSE PROGRESS ───────────────────────────────────────────
@api_bp.route("/progress", methods=["GET"])
@jwt_required()
def get_progress():
    user = User.query.get(int(get_jwt_identity()))
    prog = CourseProgress.query.filter_by(user_id=user.id).all()
    return jsonify({"progress": [p.to_dict() for p in prog]}), 200


@api_bp.route("/progress", methods=["POST"])
@jwt_required()
def upsert_progress():
    user = User.query.get(int(get_jwt_identity()))
    data = request.get_json()
    course_id = data.get("course_id")
    course = Course.query.get(course_id)
    if not course:
        return jsonify({"error": "Course not found"}), 404

    prog = CourseProgress.query.filter_by(user_id=user.id, course_id=course_id).first()
    if not prog:
        prog = CourseProgress(user_id=user.id, course_id=course_id)
        db.session.add(prog)

    old_status = prog.status
    prog.status       = data.get("status", prog.status)
    prog.progress_pct = data.get("progress_pct", prog.progress_pct)
    if prog.status == "in_progress" and old_status == "pending":
        prog.started_at = datetime.now(timezone.utc)
    if prog.status == "completed" and not prog.done_at:
        prog.done_at    = datetime.now(timezone.utc)
        prog.progress_pct = 100

    db.session.commit()
    return jsonify(prog.to_dict()), 200


# ── QUIZ ──────────────────────────────────────────────────────
@api_bp.route("/quiz/<skill>", methods=["GET"])
@jwt_required()
def get_quiz(skill):
    questions = generate_quiz_groq(skill, n=5)
    return jsonify({"skill": skill, "questions": questions}), 200


@api_bp.route("/quiz/submit", methods=["POST"])
@jwt_required()
def submit_quiz():
    user = User.query.get(int(get_jwt_identity()))
    data = request.get_json()
    skill   = data.get("skill")
    answers = data.get("answers", [])  # list of selected option indices
    correct_answers = data.get("correct_answers", [])  # list of correct indices

    correct = sum(1 for u, c in zip(answers, correct_answers) if u == c)
    total   = len(correct_answers)
    score   = round((correct / total) * 100, 1) if total else 0

    attempt = QuizAttempt(
        user_id=user.id, skill=skill,
        score=score, total_q=total, correct_q=correct,
    )
    db.session.add(attempt)
    db.session.commit()
    return jsonify({"score": score, "correct": correct, "total": total}), 200


@api_bp.route("/quiz/history", methods=["GET"])
@jwt_required()
def quiz_history():
    user = User.query.get(int(get_jwt_identity()))
    attempts = QuizAttempt.query.filter_by(user_id=user.id).order_by(QuizAttempt.attempted_at.desc()).all()
    return jsonify({"attempts": [a.to_dict() for a in attempts]}), 200


# ── DASHBOARD SUMMARY ─────────────────────────────────────────
@api_bp.route("/dashboard", methods=["GET"])
@jwt_required()
def dashboard():
    user = User.query.get(int(get_jwt_identity()))
    skills  = [s.skill_name for s in user.skills]
    prog    = CourseProgress.query.filter_by(user_id=user.id).all()
    roadmap = RoadmapItem.query.filter_by(user_id=user.id).order_by(RoadmapItem.order_idx).all()
    attempts= QuizAttempt.query.filter_by(user_id=user.id).order_by(QuizAttempt.attempted_at.desc()).limit(10).all()

    completed  = [p for p in prog if p.status == "completed"]
    in_progress= [p for p in prog if p.status == "in_progress"]
    pending    = [p for p in prog if p.status == "pending"]
    rm_done    = [r for r in roadmap if r.status == "completed"]

    overall_pct = int(len(rm_done) / len(roadmap) * 100) if roadmap else 0

    target_role = user.target_role or "Not set"
    gap_result  = {}
    if target_role != "Not set":
        gap_result = analyze_gaps(target_role, skills, user.role)

    return jsonify({
        "user": user.to_dict(),
        "skills": skills,
        "gap_analysis": gap_result,
        "overall_progress_pct": overall_pct,
        "courses": {
            "completed": len(completed),
            "in_progress": len(in_progress),
            "pending": len(pending),
            "completed_list": [p.to_dict() for p in completed[:5]],
            "in_progress_list": [p.to_dict() for p in in_progress[:5]],
        },
        "roadmap": [r.to_dict() for r in roadmap],
        "quiz_attempts": [a.to_dict() for a in attempts],
        "next_steps": [r.to_dict() for r in roadmap if r.status == "pending"][:3],
    }), 200
