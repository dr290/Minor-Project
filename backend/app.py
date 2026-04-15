import os
from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_bcrypt import Bcrypt
from dotenv import load_dotenv

load_dotenv()

from models.database import db
from routes.auth import auth_bp, bcrypt
from routes.api import api_bp
from data.courses import COURSE_DATASET
import json

def create_app():
    app = Flask(__name__)

    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL", "sqlite:///skillbridge.db")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret-key-change-in-production")
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "jwt-secret-change-in-production")
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = False   # tokens don't expire for demo

    db.init_app(app)
    bcrypt.init_app(app)
    JWTManager(app)
    CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000"])

    app.register_blueprint(auth_bp, url_prefix="/auth")
    app.register_blueprint(api_bp,  url_prefix="/api")

    with app.app_context():
        db.create_all()
        _seed_courses()

    return app


def _seed_courses():
    """Seed static dataset courses into DB on first run."""
    from models.database import Course
    if Course.query.count() > 0:
        return
    for c in COURSE_DATASET:
        course = Course(
            title=c["title"], provider=c["provider"],
            url=c["url"], skills_json=json.dumps(c["skills"]),
            domain=c["domain"], difficulty=c["difficulty"],
            rating=c["rating"], duration_hrs=c["duration_hrs"],
            is_free=c["is_free"], source_type="dataset",
        )
        db.session.add(course)
    db.session.commit()
    print(f"[DB] Seeded {len(COURSE_DATASET)} courses")


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5000)
