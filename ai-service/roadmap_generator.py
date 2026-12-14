
import json
from pathlib import Path

from job_matcher import standardize_skill


BASE_DIR = Path(__file__).resolve().parent


# Load learning resource database
with open(
    BASE_DIR / "learning_resources.json",
    "r",
    encoding="utf-8"
) as file:
    LEARNING_RESOURCES = json.load(file)


# Normalize skill names for accurate lookup
RESOURCE_LOOKUP = {
    standardize_skill(skill): details
    for skill, details in LEARNING_RESOURCES.items()
}


PRIORITY_ORDER = {
    "High": 1,
    "Medium": 2,
    "Low": 3
}


# Generate a fallback plan for unknown skills
def create_default_plan(skill):

    return {
        "estimated_days": 7,

        "priority": "Medium",

        "topics": [
            f"Introduction to {skill}",
            f"Core concepts of {skill}",
            f"Practical applications of {skill}",
            f"Hands-on exercises using {skill}"
        ],

        "practice": (
            f"Complete a small practical project "
            f"demonstrating {skill}."
        ),

        "resource": None
    }


# Generate personalized learning roadmap
def generate_roadmap(job):

    job_title = job["job_title"]

    missing_skills = job["missing_skills"]

    learning_steps = []

    total_days = 0


    # Generate learning plan for each missing skill
    for skill in missing_skills:

        normalized_skill = standardize_skill(skill)

        details = RESOURCE_LOOKUP.get(
            normalized_skill
        )

        resource_type = "Curated"

        if details is None:

            details = create_default_plan(skill)

            resource_type = "General"


        estimated_days = details["estimated_days"]

        total_days += estimated_days


        learning_steps.append({

            "skill": skill,

            "priority": details["priority"],

            "estimated_days": estimated_days,

            "topics": details["topics"],

            "practice": details["practice"],

            "resource": details["resource"],

            "resource_type": resource_type

        })


    # Arrange skills according to priority
    learning_steps.sort(

        key=lambda step: PRIORITY_ORDER.get(
            step["priority"],
            4
        )

    )


    # Assign phase numbers
    for index, step in enumerate(
        learning_steps,
        start=1
    ):

        step["phase"] = index


    # Determine learning status
    if not missing_skills:

        status = "All required skills detected"

        message = (
            "Your resume mentions all the required "
            "skills for this career profile. "
            "Focus on practical projects, interview "
            "preparation and strengthening your knowledge."
        )

    else:

        status = "Learning recommended"

        message = (
            f"Focus on the {len(missing_skills)} "
            f"skills not detected in your resume "
            f"to improve your compatibility "
            f"with this career role."
        )


    return {

        "job_title": job_title,

        "status": status,

        "message": message,

        "match_percentage": job["match_percentage"],

        "total_skills_to_learn": len(missing_skills),

        "estimated_learning_days": total_days,

        "learning_steps": learning_steps,

        "final_project": (
            f"Build a portfolio project demonstrating "
            f"the practical skills required for "
            f"a {job_title}."
        )

    }
