
import json
from pathlib import Path
from datetime import datetime, timezone

BASE_DIR = Path(__file__).resolve().parent


def load_database(filename):

    file_path = BASE_DIR / filename

    with file_path.open("r", encoding="utf-8-sig") as file:
        return json.load(file)


def count_records(data, possible_keys):

    if isinstance(data, list):
        return len(data)

    if isinstance(data, dict):

        for key in possible_keys:

            if key in data:

                records = data[key]

                if isinstance(records, (list, dict)):
                    return len(records)

        return len(data)

    raise ValueError("Unsupported database structure")


# Count individual skills across all categories

def count_skills(data):

    if isinstance(data, list):
        return len(data)

    if isinstance(data, dict):

        total = 0

        for category, skills in data.items():

            if isinstance(skills, list):
                total += len(skills)

            elif isinstance(skills, dict):
                total += count_skills(skills)

        return total

    return 0


def get_platform_statistics():

    jobs = load_database("jobs_database.json")

    skills = load_database("skills_database.json")

    learning = load_database("learning_resources.json")

    questions = load_database("interview_questions.json")


    question_list = questions

    if isinstance(questions, dict):
        question_list = questions.get("questions", [])

    if not isinstance(question_list, list):
        raise ValueError("Invalid interview database")


    topics = set()

    categories = set()

    difficulties = {
        "Easy": 0,
        "Medium": 0,
        "Hard": 0
    }


    for question in question_list:

        topic = question.get("topic")

        category = question.get("category")

        difficulty = question.get("difficulty")


        if topic:
            topics.add(topic)

        if category:
            categories.add(category)

        if difficulty in difficulties:
            difficulties[difficulty] += 1


    return {

        "status": "success",

        "totalCareerProfiles": count_records(
            jobs, ["jobs", "careers", "profiles"]
        ),

        "totalSkills": count_skills(skills),

        "totalSkillCategories": (
            len(skills) if isinstance(skills, dict) else 0
        ),

        "totalLearningProfiles": count_records(
            learning, ["resources", "learning_resources"]
        ),

        "totalInterviewQuestions": len(question_list),

        "totalInterviewTopics": len(topics),

        "totalInterviewCategories": len(categories),

        "difficultyDistribution": difficulties,

        "lastUpdated": datetime.now(
            timezone.utc
        ).isoformat()

    }
