
import json
from pathlib import Path

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from skill_extractor import normalize_skill, SKILL_ALIASES


BASE_DIR = Path(__file__).resolve().parent


# Load career role database
with open(
    BASE_DIR / "jobs_database.json",
    "r",
    encoding="utf-8"
) as file:
    JOB_DATABASE = json.load(file)


# Create alias lookup
ALIAS_LOOKUP = {}

for canonical, aliases in SKILL_ALIASES.items():

    ALIAS_LOOKUP[canonical.lower()] = canonical

    for alias in aliases:
        ALIAS_LOOKUP[alias.lower()] = canonical


def standardize_skill(skill):

    skill = skill.strip()

    skill = ALIAS_LOOKUP.get(skill.lower(), skill)

    return normalize_skill(skill).lower()


# Preserve complete technical skill names
def skill_analyzer(skills):

    return skills


# Main job recommendation function
def recommend_jobs(resume_skills, top_n=10):

    resume_skill_set = {
        standardize_skill(skill)
        for skill in resume_skills
        if skill.strip()
    }

    if not resume_skill_set:
        return []

    job_skill_lists = []

    for job in JOB_DATABASE:

        skills = list({
            standardize_skill(skill)
            for skill in job["required_skills"]
        })

        job_skill_lists.append(skills)

    documents = job_skill_lists + [
        sorted(resume_skill_set)
    ]

    # TF-IDF vectorization
    vectorizer = TfidfVectorizer(
        analyzer=skill_analyzer
    )

    tfidf_matrix = vectorizer.fit_transform(
        documents
    )

    # Calculate cosine similarity
    similarity_scores = cosine_similarity(
        tfidf_matrix[-1],
        tfidf_matrix[:-1]
    )[0]

    recommendations = []

    for index, job in enumerate(JOB_DATABASE):

        required_skills = {
            standardize_skill(skill): skill
            for skill in job["required_skills"]
        }

        matched_skills = []
        missing_skills = []

        for normalized, original in required_skills.items():

            if normalized in resume_skill_set:
                matched_skills.append(original)
            else:
                missing_skills.append(original)

        total_required = len(required_skills)

        skill_coverage = (
            len(matched_skills) / total_required
        ) * 100 if total_required else 0

        similarity = float(
            similarity_scores[index]
        ) * 100

        # Hybrid compatibility score
        match_score = (
            0.7 * skill_coverage
            + 0.3 * similarity
        )

        if not matched_skills:
            continue

        # Compatibility level
        if match_score >= 80:
            match_level = "Excellent Match"

        elif match_score >= 60:
            match_level = "Good Match"

        elif match_score >= 40:
            match_level = "Moderate Match"

        else:
            match_level = "Low Match"

        recommendations.append({

            "job_id": job["id"],

            "job_title": job["title"],

            "category": job["category"],

            "description": job["description"],

            "match_percentage": round(
                match_score, 2
            ),

            "skill_coverage": round(
                skill_coverage, 2
            ),

            "cosine_similarity": round(
                similarity, 2
            ),

            "match_level": match_level,

            "matched_skills": matched_skills,

            "missing_skills": missing_skills,

            "total_required_skills": total_required,

            "total_matched_skills": len(
                matched_skills
            ),

            "total_missing_skills": len(
                missing_skills
            )

        })

    # Sort recommendations from highest to lowest
    recommendations.sort(
        key=lambda job: (
            job["match_percentage"],
            job["skill_coverage"]
        ),
        reverse=True
    )

    return recommendations[:top_n]
