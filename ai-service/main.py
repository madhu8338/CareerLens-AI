from pydantic import BaseModel, Field

from interview_generator import (
    generate_interview_questions,
    get_interview_statistics,
    get_available_topics
)
from fastapi import FastAPI, UploadFile, File, HTTPException

from resume_parser import extract_text_from_pdf
from skill_extractor import extract_skills
from job_matcher import recommend_jobs
from roadmap_generator import generate_roadmap


app = FastAPI(
    title="CareerLens AI Service",
    description="AI-powered resume analysis and career intelligence engine",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to CareerLens AI Service",
        "status": "running"
    }


@app.get("/health")
def health():
    return {
        "status": "success",
        "service": "CareerLens AI Engine",
        "message": "AI service is running successfully"
    }


@app.post("/analyze-resume")
async def analyze_resume(file: UploadFile = File(...)):

    if not (file.filename or "").lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    try:
        content = await file.read(5 * 1024 * 1024 + 1)

    finally:
        await file.close()

    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="Maximum file size is 5 MB"
        )

    try:
        text = extract_text_from_pdf(content)

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Unable to read PDF file"
        )

    if not text.strip():
        raise HTTPException(
            status_code=400,
            detail="No readable text found in PDF"
        )

    # Step 1: Extract technical skills
    skill_result = extract_skills(text)

    # Step 2: Generate career recommendations
    job_recommendations = recommend_jobs(
        skill_result["skills"],
        top_n=10
    )

    # Step 3: Identify best matching career
    best_match = (
        job_recommendations[0]
        if job_recommendations
        else None
    )

    # Step 4: Generate learning roadmaps
    learning_roadmaps = []

    for job in job_recommendations:

        roadmap = generate_roadmap(job)

        roadmap["job_id"] = job["job_id"]

        learning_roadmaps.append(roadmap)

    # Step 5: Identify the best career roadmap
    best_match_roadmap = (
        learning_roadmaps[0]
        if learning_roadmaps
        else None
    )

    # Step 6: Return complete analysis report
    return {

        "status": "success",

        "filename": file.filename,

        "word_count": len(text.split()),

        "character_count": len(text),

        "skills": skill_result["skills"],

        "total_skills":
            skill_result["total_skills"],

        "categorized_skills":
            skill_result["categorized_skills"],

        "additional_skills":
            skill_result["additional_skills"],

        "total_additional_skills":
            skill_result["total_additional_skills"],

        "total_detected":
            skill_result["total_detected"],

        "best_match": best_match,

        "total_recommendations":
            len(job_recommendations),

        "job_recommendations":
            job_recommendations,

        "best_match_roadmap":
            best_match_roadmap,

        "total_roadmaps":
            len(learning_roadmaps),

        "learning_roadmaps":
            learning_roadmaps

    }

# ==========================================
# INTERVIEW PREPARATION MODULE
# ==========================================


class InterviewRequest(BaseModel):

    career: str | None = Field(
        default=None,
        max_length=150
    )

    skills: list[str] = Field(
        default_factory=list,
        max_length=600
    )

    missing_skills: list[str] = Field(
        default_factory=list,
        max_length=600
    )

    topic: str = Field(
        default="All",
        max_length=100
    )

    difficulty: str = Field(
        default="All",
        max_length=20
    )

    question_type: str = Field(
        default="All",
        max_length=20
    )

    limit: int = Field(
        default=10,
        ge=1,
        le=50
    )


# Interview database statistics

@app.get("/interview/statistics")
def interview_statistics():

    return get_interview_statistics()


# Available interview topics

@app.get("/interview/topics")
def interview_topics():

    topics = get_available_topics()

    return {

        "status": "success",

        "total_topics": len(topics),

        "topics": topics

    }


# Generate personalized interview questions

@app.post("/interview/generate")
def generate_interview(request: InterviewRequest):

    try:

        result = generate_interview_questions(

            career=request.career,

            skills=request.skills,

            missing_skills=request.missing_skills,

            topic=request.topic,

            difficulty=request.difficulty,

            question_type=request.question_type,

            limit=request.limit

        )

        return result

    except ValueError as error:

        raise HTTPException(

            status_code=400,

            detail=str(error)

        )
# ==========================================
# LIVE JOBS API
# ==========================================

from live_jobs import (
    get_live_jobs_status,
    search_live_jobs
)


@app.get("/live-jobs/status")
def live_jobs_status():

    return get_live_jobs_status()


@app.get("/live-jobs/search")
def live_jobs_search(
    keyword: str,
    location: str = "",
    jobType: str = "all",
    page: int = 1
):

    return search_live_jobs(
        keyword=keyword,
        location=location,
        job_type=jobType,
        page=page
    )

# Admin platform statistics

from platform_statistics import get_platform_statistics


@app.get("/platform/statistics")
def platform_statistics():

    return get_platform_statistics()

# ======================================
# Internal AI Service Security
# ======================================

import os
import secrets

from fastapi import Request
from fastapi.responses import JSONResponse


@app.middleware("http")
async def verify_internal_api_key(request: Request, call_next):

    # Allow basic health checks

    if request.url.path in {"/", "/health"}:
        return await call_next(request)


    expected_key = os.getenv("INTERNAL_API_KEY", "")

    provided_key = request.headers.get(
        "X-Internal-API-Key", ""
    )


    if not expected_key:

        return JSONResponse(
            status_code=503,
            content={
                "detail": "Internal service is not configured"
            }
        )


    if not secrets.compare_digest(
        provided_key.encode("utf-8"),
        expected_key.encode("utf-8")
    ):

        return JSONResponse(
            status_code=403,
            content={
                "detail": "Access denied"
            }
        )


    return await call_next(request)
