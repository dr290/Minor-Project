"""
SkillBridge — Hybrid Recommendation Engine
Pipeline: Gap Analysis → Dataset Match → API Fetch → Merge + Rank
"""

import os, json, requests
from data.courses import COURSE_DATASET, ROLE_SKILL_MAP

YOUTUBE_API_KEY = os.getenv("YOUTUBE_API_KEY", "")
RAPIDAPI_KEY    = os.getenv("RAPIDAPI_KEY", "")
GROQ_API_KEY    = os.getenv("GROQ_API_KEY", "")


# ══════════════════════════════════════════════════════════════
#  1. SKILL GAP ANALYSIS
# ══════════════════════════════════════════════════════════════

def analyze_gaps(target_role: str, known_skills: list, user_role: str = "student") -> dict:
    """Return gap skills, match %, and roadmap stages."""
    role_data = ROLE_SKILL_MAP.get(target_role, {})
    required  = [s.lower() for s in role_data.get("required", [])]
    advanced  = [s.lower() for s in role_data.get("advanced", [])]
    known     = [s.lower().strip() for s in known_skills]

    req_gaps  = [s for s in required if not any(k in s or s in k for k in known)]
    adv_gaps  = [s for s in advanced if not any(k in s or s in k for k in known)]
    known_req = [s for s in required if any(k in s or s in k for k in known)]

    total     = len(required) + len(advanced)
    matched   = len(known_req) + len([s for s in advanced if any(k in s or s in k for k in known)])
    readiness = int((matched / total) * 100) if total > 0 else 0

    # Build roadmap stages
    roadmap = []
    for i, skill in enumerate(req_gaps[:5]):
        roadmap.append({"skill": skill, "level": "beginner", "order": i+1, "week": (i+1)*2})
    for i, skill in enumerate(req_gaps[5:]):
        roadmap.append({"skill": skill, "level": "intermediate", "order": len(req_gaps[:5])+i+1, "week": (len(req_gaps[:5])+i+1)*2})
    for i, skill in enumerate(adv_gaps):
        roadmap.append({"skill": skill, "level": "advanced", "order": len(req_gaps)+i+1, "week": (len(req_gaps)+i+1)*2+2})

    return {
        "target_role": target_role,
        "known_skills": known_req,
        "gap_skills": req_gaps + adv_gaps,
        "required_gaps": req_gaps,
        "advanced_gaps": adv_gaps,
        "readiness_pct": readiness,
        "roadmap": roadmap,
    }


# ══════════════════════════════════════════════════════════════
#  2. DATASET MATCHING
# ══════════════════════════════════════════════════════════════

def _skill_match_score(course_skills: list, target_skills: list) -> float:
    cs = set(s.lower() for s in course_skills)
    ts = set(s.lower() for s in target_skills)
    if not ts:
        return 0.0
    overlap = sum(1 for t in ts if any(t in c or c in t for c in cs))
    return overlap / len(ts)


def _rank_score(course: dict, target_skills: list, user_role: str = "student") -> float:
    """
    Score = 0.4 * skill_match + 0.3 * rating/5 + 0.2 * free_bonus + 0.1 * level_bonus
    """
    skill_match = _skill_match_score(course.get("skills", []), target_skills)
    rating_norm = course.get("rating", 4.0) / 5.0
    free_bonus  = 0.2 if course.get("is_free") else 0.0

    # Level bonus — students prefer beginner, professionals prefer advanced
    difficulty = course.get("difficulty", "intermediate")
    if user_role == "student":
        level_bonus = 0.1 if difficulty in ["beginner", "intermediate"] else 0.0
    else:
        level_bonus = 0.1 if difficulty in ["intermediate", "advanced"] else 0.0

    return 0.4*skill_match + 0.3*rating_norm + 0.2*free_bonus + 0.1*level_bonus


def get_dataset_recommendations(gap_skills: list, user_role: str = "student", top_n: int = 12) -> list:
    """Filter and rank static dataset courses by gap skills."""
    scored = []
    for c in COURSE_DATASET:
        score = _rank_score(c, gap_skills, user_role)
        if score > 0.05:
            entry = dict(c)
            entry["rank_score"] = round(score, 3)
            entry["source_type"] = "dataset"
            scored.append(entry)
    scored.sort(key=lambda x: x["rank_score"], reverse=True)
    return scored[:top_n]


# ══════════════════════════════════════════════════════════════
#  3. LIVE API FETCHING
# ══════════════════════════════════════════════════════════════

def fetch_youtube_videos(skill: str, max_results: int = 3) -> list:
    """Fetch YouTube tutorials for a skill. Falls back to search URL."""
    if not YOUTUBE_API_KEY or YOUTUBE_API_KEY == "your-youtube-api-key-here":
        query = f"{skill} tutorial".replace(" ", "+")
        return [{
            "title": f"{skill} Tutorial — YouTube",
            "provider": "YouTube",
            "url": f"https://www.youtube.com/results?search_query={query}",
            "skills": [skill],
            "difficulty": "beginner",
            "rating": 4.5,
            "duration_hrs": 1.0,
            "is_free": True,
            "source_type": "live",
            "thumbnail": f"https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
            "rank_score": 0.5,
        }]

    try:
        resp = requests.get(
            "https://www.googleapis.com/youtube/v3/search",
            params={"key": YOUTUBE_API_KEY, "q": f"{skill} tutorial full course",
                    "part": "snippet", "type": "video", "maxResults": max_results,
                    "videoDuration": "medium", "relevanceLanguage": "en"},
            timeout=8,
        )
        if resp.status_code == 200:
            items = resp.json().get("items", [])
            results = []
            for item in items:
                vid_id = item["id"]["videoId"]
                snippet = item["snippet"]
                results.append({
                    "title": snippet["title"],
                    "provider": snippet.get("channelTitle", "YouTube"),
                    "url": f"https://www.youtube.com/watch?v={vid_id}",
                    "skills": [skill],
                    "difficulty": "beginner",
                    "rating": 4.5,
                    "duration_hrs": 1.5,
                    "is_free": True,
                    "source_type": "live",
                    "thumbnail": snippet.get("thumbnails", {}).get("high", {}).get("url", ""),
                    "rank_score": 0.6,
                })
            return results
    except Exception as e:
        print(f"[YouTube API] {e}")

    return []


def fetch_rapidapi_courses(skill: str, max_results: int = 3) -> list:
    """Fetch Udemy courses via RapidAPI. Falls back to direct search URL."""
    if not RAPIDAPI_KEY or RAPIDAPI_KEY == "your-rapidapi-key-here":
        query = skill.replace(" ", "%20")
        return [{
            "title": f"{skill} — Udemy Search",
            "provider": "Udemy",
            "url": f"https://www.udemy.com/courses/search/?q={query}&price=price-free",
            "skills": [skill],
            "difficulty": "beginner",
            "rating": 4.3,
            "duration_hrs": 10.0,
            "is_free": True,
            "source_type": "live",
            "thumbnail": "",
            "rank_score": 0.4,
        }]

    try:
        resp = requests.get(
            "https://udemy-courses-alternatives.p.rapidapi.com/search",
            params={"query": skill, "page": "1", "page_size": str(max_results)},
            headers={"X-RapidAPI-Key": RAPIDAPI_KEY, "X-RapidAPI-Host": "udemy-courses-alternatives.p.rapidapi.com"},
            timeout=8,
        )
        if resp.status_code == 200:
            items = resp.json().get("courses", [])
            results = []
            for item in items:
                results.append({
                    "title": item.get("title", f"{skill} Course"),
                    "provider": "Udemy",
                    "url": item.get("url", f"https://www.udemy.com/courses/search/?q={skill}"),
                    "skills": [skill],
                    "difficulty": item.get("instructional_level_simple", "beginner").lower(),
                    "rating": float(item.get("rating", 4.0)),
                    "duration_hrs": float(item.get("content_info", "10").split()[0]),
                    "is_free": item.get("is_paid", True) == False,
                    "source_type": "live",
                    "thumbnail": item.get("image_480x270", ""),
                    "rank_score": 0.55,
                })
            return results
    except Exception as e:
        print(f"[RapidAPI] {e}")
    return []


# ══════════════════════════════════════════════════════════════
#  4. MERGE + RANK PIPELINE
# ══════════════════════════════════════════════════════════════

def get_recommendations(gap_skills: list, user_role: str = "student", target_role: str = "") -> dict:
    """
    Full pipeline: dataset match + live APIs + merge + rank.
    Returns tagged results: dataset | live
    """
    # Dataset recommendations
    dataset_results = get_dataset_recommendations(gap_skills, user_role, top_n=10)

    # Live API results for top 3 gap skills
    live_results = []
    for skill in gap_skills[:3]:
        live_results.extend(fetch_youtube_videos(skill, max_results=2))
        live_results.extend(fetch_rapidapi_courses(skill, max_results=1))

    # Merge and deduplicate by title similarity
    seen_titles = set()
    merged = []
    for c in dataset_results:
        key = c["title"][:40].lower()
        if key not in seen_titles:
            seen_titles.add(key)
            merged.append(c)
    for c in live_results:
        key = c["title"][:40].lower()
        if key not in seen_titles:
            seen_titles.add(key)
            merged.append(c)

    # Final sort by rank_score
    merged.sort(key=lambda x: x.get("rank_score", 0), reverse=True)

    return {
        "total": len(merged),
        "dataset_count": len(dataset_results),
        "live_count": len(live_results),
        "courses": merged,
    }


# ══════════════════════════════════════════════════════════════
#  5. GROQ QUIZ GENERATION (fallback to static bank)
# ══════════════════════════════════════════════════════════════

def generate_quiz_groq(skill: str, n: int = 5) -> list:
    from data.courses import get_quiz_for_skill
    if not GROQ_API_KEY or GROQ_API_KEY == "your-groq-api-key-here":
        return get_quiz_for_skill(skill)
    try:
        import re
        resp = requests.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={"Authorization": f"Bearer {GROQ_API_KEY}", "Content-Type": "application/json"},
            json={
                "model": "llama3-70b-8192",
                "messages": [
                    {"role": "system", "content": "Generate quiz questions. Return ONLY a JSON array."},
                    {"role": "user", "content": f"Generate {n} multiple choice questions about '{skill}'. Each item: {{\"q\": \"...\", \"options\": [\"A\",\"B\",\"C\",\"D\"], \"answer\": 0}}. Return pure JSON array only."}
                ],
                "max_tokens": 1000, "temperature": 0.4,
            },
            timeout=20,
        )
        if resp.status_code == 200:
            text = resp.json()["choices"][0]["message"]["content"].strip()
            text = re.sub(r"```(?:json)?", "", text).strip().strip("`")
            questions = json.loads(text)
            if isinstance(questions, list) and len(questions) > 0:
                return questions[:n]
    except Exception as e:
        print(f"[Groq Quiz] {e}")
    return get_quiz_for_skill(skill)
