
import json
import random

from pathlib import Path
from collections import Counter


# ==========================================
# LOAD DATABASES
# ==========================================

BASE_DIR = Path(__file__).resolve().parent

DATABASE_PATH = BASE_DIR / "interview_questions.json"

JOBS_DATABASE_PATH = BASE_DIR / "jobs_database.json"


with open(DATABASE_PATH, "r", encoding="utf-8") as file:

    INTERVIEW_QUESTIONS = json.load(file)


with open(JOBS_DATABASE_PATH, "r", encoding="utf-8") as file:

    JOB_PROFILES = json.load(file)


# ==========================================
# COMMON SKILL ALIASES
# ==========================================

ALIASES = {

    "react.js": "React",
    "reactjs": "React",
    "js": "JavaScript",
    "ts": "TypeScript",
    "nodejs": "Node.js",
    "node": "Node.js",
    "springboot": "Spring Boot",
    "ml": "Machine Learning",
    "dl": "Deep Learning",
    "ai": "Artificial Intelligence",
    "natural language processing": "NLP",
    "object oriented programming": "OOP",
    "object-oriented programming": "OOP",
    "data structures and algorithms": "DSA",
    "data structures": "DSA",
    "algorithms": "DSA",
    "restful api": "REST API",
    "rest apis": "REST API",
    "sklearn": "Scikit-learn",
    "selenium webdriver": "Selenium",
    "amazon web services": "AWS",
    "os": "Operating Systems",
    "cn": "Computer Networks",
    "k8s": "Kubernetes",
    "iot": "Internet of Things",
    "embedded programming": "Embedded Systems",
    "networking": "Computer Networks",
    "cyber security": "Cybersecurity",
    "ms excel": "Excel",
    "microsoft excel": "Excel",
    "powerbi": "Power BI",
    "ci cd": "CI/CD"

}


# ==========================================
# NORMALIZE SKILL NAMES
# ==========================================

def normalize_skill(skill):

    value = str(skill or "").strip().lower()

    return ALIASES.get(value, value).lower()


def normalize_career(career):

    return str(career or "").strip().lower()


# ==========================================
# CAREER-SPECIFIC INTERVIEW TOPICS
# ==========================================

CAREER_TOPICS = {

    "Software Developer": [
        "Java", "Python", "C", "OOP",
        "DSA", "SQL", "Git",
        "Software Engineering"
    ],

    "Java Backend Developer": [
        "Java", "Spring Boot", "OOP",
        "SQL", "MySQL", "REST API",
        "Git", "System Design"
    ],

    "Java Developer": [
        "Java", "OOP", "DSA",
        "Spring Boot", "SQL", "REST API"
    ],

    "Python Developer": [
        "Python", "OOP", "DSA",
        "FastAPI", "SQL", "REST API", "Git"
    ],

    "Frontend Developer": [
        "HTML", "CSS", "JavaScript",
        "React", "TypeScript",
        "Accessibility", "Git"
    ],

    "React Developer": [
        "React", "JavaScript", "HTML",
        "CSS", "TypeScript",
        "REST API", "Git"
    ],

    "MERN Stack Developer": [
        "MongoDB", "Node.js", "React",
        "JavaScript", "HTML", "CSS",
        "REST API", "Express.js"
    ],

    "Full Stack Developer": [
        "HTML", "CSS", "JavaScript",
        "React", "Node.js", "SQL",
        "REST API", "Git"
    ],

    "Backend Developer": [
        "Java", "Python", "Node.js",
        "REST API", "SQL", "System Design"
    ],

    "Data Scientist": [
        "Python", "Machine Learning",
        "Deep Learning", "Pandas",
        "NumPy", "SQL", "Scikit-learn",
        "Statistics"
    ],

    "Data Analyst": [
        "Python", "SQL", "Data Analysis",
        "Pandas", "NumPy", "Power BI",
        "Excel", "Statistics"
    ],

    "Machine Learning Engineer": [
        "Python", "Machine Learning",
        "Deep Learning", "NLP",
        "NumPy", "Scikit-learn", "FastAPI"
    ],

    "AI Engineer": [
        "Python", "Artificial Intelligence",
        "Machine Learning", "Deep Learning",
        "NLP", "FastAPI"
    ],

    "Software Tester": [
        "Manual Testing", "Selenium",
        "TestNG", "Postman", "SQL", "Agile"
    ],

    "QA Automation Engineer": [
        "Selenium", "Java", "TestNG",
        "Postman", "Manual Testing",
        "Git", "CI/CD"
    ],

    "DevOps Engineer": [
        "Linux", "Git", "Docker",
        "Kubernetes", "CI/CD", "AWS",
        "Cloud Computing"
    ],

    "Cloud Engineer": [
        "Cloud Computing", "AWS",
        "Linux", "Docker",
        "Kubernetes", "Security"
    ],

    "Cybersecurity Analyst": [
        "Security", "Cybersecurity",
        "Network Security",
        "Computer Networks", "Linux",
        "Operating Systems", "Python",
        "Cryptography"
    ],

    "Database Administrator": [
        "SQL", "MySQL", "MongoDB",
        "Security", "Linux"
    ],

    "UI/UX Designer": [
        "Figma", "Accessibility",
        "HTML", "CSS",
        "UI Design", "UX Design"
    ],

    "Software Development Engineer": [
        "DSA", "OOP", "Java", "Python",
        "System Design", "SQL",
        "Operating Systems",
        "Computer Networks"
    ],

    "IoT Engineer": [
        "Internet of Things",
        "Embedded Systems",
        "Arduino",
        "Raspberry Pi",
        "MQTT",
        "Sensors",
        "Microcontrollers",
        "IoT Security",
        "Edge Computing",
        "Computer Networks",
        "C"
    ],

    "Embedded Systems Engineer": [
        "Embedded Systems",
        "Microcontrollers",
        "C", "C++",
        "RTOS",
        "Arduino",
        "Sensors"
    ],

    "Robotics Engineer": [
        "Robotics",
        "Python", "C++",
        "Arduino",
        "Sensors",
        "Control Systems",
        "Embedded Systems"
    ],

    "Blockchain Developer": [
        "Blockchain",
        "Solidity",
        "Smart Contracts",
        "Ethereum",
        "Cryptography",
        "Web3"
    ],

    "Android Developer": [
        "Android", "Kotlin",
        "Java", "OOP",
        "REST API",
        "Mobile Development"
    ],

    "iOS Developer": [
        "Swift",
        "iOS",
        "Mobile Development",
        "REST API",
        "OOP"
    ],

    "Network Engineer": [
        "Computer Networks",
        "Network Security",
        "Linux",
        "TCP/IP",
        "Routing",
        "Switching"
    ],

    "Business Analyst": [
        "Business Analysis",
        "Data Analysis",
        "SQL",
        "Excel",
        "Agile",
        "Requirements Analysis"
    ],

    "Data Engineer": [
        "Python", "SQL",
        "Apache Spark",
        "ETL",
        "Data Warehousing",
        "Apache Kafka"
    ],

    "NLP Engineer": [
        "Python", "NLP",
        "Machine Learning",
        "Deep Learning",
        "Transformers"
    ],

    "Computer Vision Engineer": [
        "Python",
        "Computer Vision",
        "OpenCV",
        "Machine Learning",
        "Deep Learning"
    ],

    "Game Developer": [
        "C++",
        "C#",
        "Unity",
        "Unreal Engine",
        "OOP",
        "Game Development"
    ],

    "RPA Developer": [
        "RPA",
        "Automation Anywhere",
        "UiPath",
        "Process Automation",
        "Workflow Automation",
        "SQL"
    ],

    "Technical Support Engineer": [
        "Operating Systems",
        "Computer Networks",
        "Linux",
        "Troubleshooting",
        "Security"
    ],

    "Power BI Developer": [
        "Power BI",
        "SQL",
        "Data Analysis",
        "DAX",
        "Excel"
    ],

    "Product Manager": [
        "Product Management",
        "Agile",
        "Product Strategy",
        "Software Engineering",
        "Business Analysis"
    ],

    "Scrum Master": [
        "Agile",
        "Scrum",
        "Software Engineering",
        "Project Management"
    ]

}


# ==========================================
# AUTOMATIC CAREER PROFILE EXPANSION
# ==========================================

def build_career_profiles():

    profiles = {}

    for career, topics in CAREER_TOPICS.items():

        profiles[normalize_career(career)] = {

            "title": career,

            "topics": {
                normalize_skill(topic)
                for topic in topics
            }

        }


    # Add careers and their required skills
    # from the job matching database.

    for job in JOB_PROFILES:

        title = str(
            job.get("title", "")
        ).strip()

        if not title:

            continue

        career_key = normalize_career(title)

        required_skills = job.get(
            "required_skills", []
        )

        normalized_skills = {

            normalize_skill(skill)

            for skill in required_skills

            if str(skill).strip()

        }


        if career_key not in profiles:

            profiles[career_key] = {

                "title": title,

                "topics": set()

            }


        profiles[career_key]["topics"].update(
            normalized_skills
        )


    return profiles


CAREER_PROFILES = build_career_profiles()


# ==========================================
# GET AVAILABLE INTERVIEW TOPICS
# ==========================================

def get_available_topics():

    return sorted({

        question["topic"]

        for question in INTERVIEW_QUESTIONS

    })


# ==========================================
# GET CAREER-SPECIFIC TOPICS
# ==========================================

def get_career_topics(career):

    career_key = normalize_career(career)

    profile = CAREER_PROFILES.get(career_key)

    if profile is None:

        return []

    return sorted(profile["topics"])


# ==========================================
# GET INTERVIEW STATISTICS
# ==========================================

def get_interview_statistics():

    difficulty_counts = Counter(

        question["difficulty"]

        for question in INTERVIEW_QUESTIONS

    )


    category_counts = Counter(

        question["category"]

        for question in INTERVIEW_QUESTIONS

    )


    topic_counts = Counter(

        question["topic"]

        for question in INTERVIEW_QUESTIONS

    )


    available_question_topics = {

        normalize_skill(question["topic"])

        for question in INTERVIEW_QUESTIONS

        if question["category"].lower() != "hr"

    }


    supported_profiles = [

        profile

        for profile in CAREER_PROFILES.values()

        if profile["topics"]
        & available_question_topics

    ]


    return {

        "total_questions":
            len(INTERVIEW_QUESTIONS),

        "total_topics":
            len(topic_counts),

        "total_categories":
            len(category_counts),

        "total_supported_careers":
            len(supported_profiles),

        "total_career_profiles":
            len(CAREER_PROFILES),

        "difficulties":
            dict(difficulty_counts),

        "categories":
            dict(category_counts),

        "topic_counts":
            dict(sorted(topic_counts.items())),

        "available_topics":
            get_available_topics(),

        "available_careers":

            sorted({

                profile["title"]

                for profile in CAREER_PROFILES.values()

            })

    }


# ==========================================
# GENERATE CAREER-SPECIFIC QUESTIONS
# ==========================================

def generate_interview_questions(

    career=None,
    skills=None,
    missing_skills=None,
    topic="All",
    difficulty="All",
    question_type="All",
    limit=10

):

    skills = skills or []

    missing_skills = missing_skills or []

    limit = max(
        1,
        min(int(limit), 50)
    )

    topic = str(topic or "All").strip().lower()

    difficulty = str(
        difficulty or "All"
    ).strip().lower()

    question_type = str(
        question_type or "All"
    ).strip().lower()


    # Validate preferences

    if difficulty not in {

        "all", "easy", "medium", "hard"

    }:

        raise ValueError(
            "Invalid difficulty level"
        )


    if question_type not in {

        "all", "technical", "hr"

    }:

        raise ValueError(
            "Invalid question type"
        )


    # Normalize resume skills

    user_skills = {

        normalize_skill(skill)

        for skill in skills

        if str(skill).strip()

    }


    # Normalize missing skills

    gap_skills = {

        normalize_skill(skill)

        for skill in missing_skills

        if str(skill).strip()

    }


    # Determine selected career

    career_key = normalize_career(career)

    has_selected_career = career_key not in {

        "",
        "all",
        "general",
        "general preparation",
        "general interview preparation"

    }


    # Get selected career profile

    career_topics = set(

        get_career_topics(career)

    )


    # Identify dedicated career topics

    dedicated_topics = set()

    for role, topics in CAREER_TOPICS.items():

        if normalize_career(role) == career_key:

            dedicated_topics = {

                normalize_skill(value)

                for value in topics

            }

            break


    candidates = []


    # ======================================
    # FILTER QUESTIONS
    # ======================================

    for question in INTERVIEW_QUESTIONS:

        question_topic = normalize_skill(
            question["topic"]
        )

        question_difficulty = str(
            question["difficulty"]
        ).lower()

        category = str(
            question["category"]
        ).lower()

        is_hr = category == "hr"


        # Selected topic filter

        if topic != "all":

            if question_topic != normalize_skill(topic):

                continue


        # Difficulty filter

        if difficulty != "all":

            if question_difficulty != difficulty:

                continue


        # Question type filter

        if question_type == "technical" and is_hr:

            continue


        if question_type == "hr" and not is_hr:

            continue


        # ==================================
        # STRICT CAREER RELEVANCE FILTER
        # ==================================

        if has_selected_career and not is_hr:

            if question_topic not in career_topics:

                continue


        # ==================================
        # PERSONALIZATION SCORE
        # ==================================

        score = 0

        reasons = []


        if question_topic in career_topics:

            score += 100

            reasons.append(
                "Relevant to selected career"
            )


        if question_topic in dedicated_topics:

            score += 25

            reasons.append(
                "Core career interview topic"
            )


        if question_topic in gap_skills and not is_hr:

            score += 15

            reasons.append(
                "Recommended to improve relevant skill gap"
            )


        if question_topic in user_skills and not is_hr:

            score += 10

            reasons.append(
                "Matches your resume skills"
            )


        if is_hr:

            score += 5

            reasons.append(
                "General HR interview preparation"
            )


        if topic != "all":

            reasons.append(
                "Matches selected topic"
            )


        if not reasons:

            reasons.append(
                "General technical practice"
            )


        candidates.append({

            **question,

            "relevance_score": score,

            "recommendation_reason":
                ", ".join(reasons)

        })


    # Randomize equal-score questions

    random.shuffle(candidates)


    # Highest career relevance first

    candidates.sort(

        key=lambda question:
            question["relevance_score"],

        reverse=True

    )


    # Never fill missing question slots
    # using unrelated technical questions.

    selected_questions = candidates[:limit]


    matched_count = sum(

        question["relevance_score"] >= 10

        for question in selected_questions

    )


    # Identify actual available career topics

    available_career_topics = sorted({

        question["topic"]

        for question in INTERVIEW_QUESTIONS

        if normalize_skill(question["topic"])
        in career_topics

        and question["category"].lower() != "hr"

    })


    # Generate coverage message

    if not selected_questions:

        message = (

            "No relevant interview questions are "

            "available for the selected career and filters. "

            "Try another difficulty or topic."

        )


    elif len(selected_questions) < limit:

        message = (

            f"Only {len(selected_questions)} relevant "

            f"questions are available for your selected "

            f"career and filters."

        )


    else:

        message = (

            f"Generated {len(selected_questions)} "

            f"interview questions for "

            f"{career or 'General Preparation'}."

        )


    # ======================================
    # RETURN RESPONSE
    # ======================================

    return {

        "status": "success",

        "career":
            career or "General Preparation",

        "topic": topic,

        "difficulty": difficulty,

        "question_type": question_type,

        "requested_questions": limit,

        "available_questions":
            len(candidates),

        "total_questions":
            len(selected_questions),

        "personalized_questions":
            matched_count,

        "career_specific":

            has_selected_career,

        "career_topics":

            available_career_topics,

        "insufficient_questions":

            len(selected_questions) < limit,

        "message":

            message,

        "questions":

            selected_questions

    }
