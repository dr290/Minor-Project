from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from flask_bcrypt import Bcrypt
from models.database import db, User, UserSkill
import json

auth_bp = Blueprint("auth", __name__)
bcrypt  = Bcrypt()


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    required = ["name", "email", "password", "role"]
    for f in required:
        if not data.get(f):
            return jsonify({"error": f"'{f}' is required"}), 400

    if User.query.filter_by(email=data["email"]).first():
        return jsonify({"error": "Email already registered"}), 409

    pw_hash = bcrypt.generate_password_hash(data["password"]).decode("utf-8")
    user = User(
        name=data["name"], email=data["email"],
        password_hash=pw_hash, role=data["role"],
        target_role=data.get("target_role"),
        domain=data.get("domain"),
        hours_per_week=data.get("hours_per_week", 10),
        timeline_weeks=data.get("timeline_weeks", 12),
        # Student fields
        education_level=data.get("education_level"),
        year_of_study=data.get("year_of_study"),
        branch=data.get("branch"),
        goal=data.get("goal"),
        # Professional fields
        current_role=data.get("current_role"),
        experience_years=data.get("experience_years"),
        current_salary=data.get("current_salary"),
        target_salary=data.get("target_salary"),
        career_goal=data.get("career_goal"),
    )
    db.session.add(user)
    db.session.flush()

    # Save skills
    for skill in data.get("current_skills", []):
        db.session.add(UserSkill(user_id=user.id, skill_name=skill))

    db.session.commit()
    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": user.to_dict()}), 201


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data.get("email")).first()
    if not user or not bcrypt.check_password_hash(user.password_hash, data.get("password", "")):
        return jsonify({"error": "Invalid credentials"}), 401
    token = create_access_token(identity=str(user.id))
    return jsonify({"token": token, "user": user.to_dict()}), 200


@auth_bp.route("/me", methods=["GET"])
@jwt_required()
def me():
    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return jsonify({"error": "User not found"}), 404
    skills = [{"skill": s.skill_name, "level": s.level} for s in user.skills]
    return jsonify({"user": user.to_dict(), "skills": skills}), 200


@auth_bp.route("/update-profile", methods=["PUT"])
@jwt_required()
def update_profile():
    user = User.query.get(int(get_jwt_identity()))
    data = request.get_json()
    for field in ["name", "target_role", "domain", "hours_per_week", "timeline_weeks",
                  "education_level", "year_of_study", "branch", "goal",
                  "current_role", "experience_years", "current_salary", "target_salary", "career_goal"]:
        if field in data:
            setattr(user, field, data[field])

    if "current_skills" in data:
        UserSkill.query.filter_by(user_id=user.id).delete()
        for skill in data["current_skills"]:
            db.session.add(UserSkill(user_id=user.id, skill_name=skill))

    db.session.commit()
    return jsonify({"user": user.to_dict()}), 200
