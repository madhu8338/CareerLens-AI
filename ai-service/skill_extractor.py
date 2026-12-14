import re
import json
from pathlib import Path


# Load the technical skills database

BASE_DIR = Path(__file__).resolve().parent

with open(
    BASE_DIR / "skills_database.json",
    "r",
    encoding="utf-8"
) as file:
    SKILL_DATABASE = json.load(file)


# Alternative names and abbreviations

SKILL_ALIASES = {
    "React": ["React.js", "ReactJS"],
    "Node.js": ["NodeJS", "Node JS"],
    "Express.js": ["ExpressJS", "Express JS"],
    "Vue.js": ["VueJS", "Vue JS"],
    "Next.js": ["NextJS", "Next JS"],
    "JavaScript": ["JS"],
    "TypeScript": ["TS"],
    "Microsoft Azure": ["Azure"],
    "Google Cloud": ["GCP", "Google Cloud Platform"],
    "AWS": ["Amazon Web Services"],
    "Microsoft Excel": ["Excel", "MS Excel"],
    "Microsoft SQL Server": ["MSSQL", "SQL Server"],
    "MongoDB": ["Mongo DB"],
    "PostgreSQL": ["Postgres"],
    "Scikit-learn": ["sklearn", "scikit learn"],
    "NLP": ["Natural Language Processing"],
    "Machine Learning": ["ML"],
    "Deep Learning": ["DL"],
    "Artificial Intelligence": ["AI"],
    "Large Language Models": ["LLM", "LLMs"],
    "REST API": ["REST APIs", "RESTful API", "RESTful APIs"],
    "Object Oriented Programming": ["OOP", "OOPS"],
    "Data Structures": ["DSA", "Data Structures and Algorithms"],
    "RPA": ["Robotic Process Automation"],
    "Selenium": ["Selenium WebDriver"],
    "REST Assured": ["RestAssured"],
    "Page Object Model": ["POM"],
    "VS Code": ["Visual Studio Code", "VSCode"],
    "Internet of Things": ["IoT"],
    "ROS": ["Robot Operating System"],
    "PCB Design": ["Printed Circuit Board Design"],
    "Power BI": ["PowerBI"],
    "CI/CD": ["Continuous Integration", "Continuous Delivery"],
    "Exploratory Data Analysis": ["EDA"]
}


# Normalize duplicate skill names

CANONICAL_NAMES = {
    "HTML5": "HTML",
    "CSS3": "CSS",
    "LLM": "Large Language Models",
    "OOP": "Object Oriented Programming",
    "DSA": "Data Structures",
    "IoT": "Internet of Things",
    "Selenium WebDriver": "Selenium"
}


# Common resume section headings

SKILL_HEADINGS = {
    "skills",
    "technical skills",
    "core skills",
    "technical expertise",
    "technical competencies",
    "technologies",
    "tools and technologies",
    "computer skills",
    "technical proficiency"
}

STOP_HEADINGS = {
    "education",
    "projects",
    "experience",
    "work experience",
    "professional experience",
    "internships",
    "internship",
    "certifications",
    "achievements",
    "objective",
    "summary",
    "professional summary",
    "interests",
    "hobbies",
    "personal details",
    "languages",
    "references",
    "soft skills"
}


# Common category labels inside skill sections

CATEGORY_LABELS = {
    "programming",
    "programming languages",
    "languages",
    "frontend",
    "backend",
    "frameworks",
    "databases",
    "database",
    "tools",
    "technologies",
    "libraries",
    "cloud",
    "devops",
    "testing",
    "software",
    "operating systems",
    "developer tools"
}


def normalize_skill(skill):

    return CANONICAL_NAMES.get(skill, skill)


def contains_skill(text, skill):

    pattern = (
        r"(?<![\w+#])"
        + re.escape(skill)
        + r"(?![\w+#])"
    )

    flags = 0 if skill in {"C", "R", "Go"} else re.IGNORECASE

    return bool(re.search(pattern, text, flags))


# Extract known skills from the entire resume

def extract_known_skills(text):

    detected = set()
    categorized = {}

    for category, skills in SKILL_DATABASE.items():

        category_matches = set()

        for skill in skills:

            variants = [skill] + SKILL_ALIASES.get(
                skill, []
            )

            for variant in variants:

                if contains_skill(text, variant):

                    canonical = normalize_skill(skill)

                    detected.add(canonical)
                    category_matches.add(canonical)

                    break

        if category_matches:

            categorized[category] = sorted(
                category_matches
            )

    return sorted(detected), categorized


# Locate technical skills sections

def extract_skill_sections(text):

    lines = text.splitlines()
    selected_lines = []
    inside_skills = False

    for line in lines:

        line = line.strip()

        if not line:
            continue

        heading = line.rstrip(":").strip().lower()

        if heading in SKILL_HEADINGS:

            inside_skills = True
            continue

        if ":" in line:

            prefix, content = line.split(":", 1)

            if prefix.strip().lower() in SKILL_HEADINGS:

                inside_skills = True
                selected_lines.append(content.strip())
                continue

        if heading in STOP_HEADINGS:

            inside_skills = False
            continue

        if inside_skills:

            selected_lines.append(line)

            if len(selected_lines) >= 40:
                break

    return selected_lines


# Identify additional potential technical skills

def extract_additional_skills(text, known_skills):

    sections = extract_skill_sections(text)

    additional_skills = {}

    known_variants = set()

    for category_skills in SKILL_DATABASE.values():

        for skill in category_skills:

            known_variants.add(skill.lower())

            for alias in SKILL_ALIASES.get(skill, []):
                known_variants.add(alias.lower())

    known_variants.update(
        skill.lower() for skill in known_skills
    )

    for line in sections:

        # Remove category labels

        if ":" in line:

            prefix, content = line.split(":", 1)

            if prefix.strip().lower() in CATEGORY_LABELS:
                line = content

        # Separate listed skills

        candidates = re.split(
            r"[,;|•●▪]+",
            line
        )

        for candidate in candidates:

            candidate = candidate.strip(" \t-–")

            if not candidate:
                continue

            if candidate.lower() in known_variants:
                continue

            if candidate.lower() in CATEGORY_LABELS:
                continue

            if not 2 <= len(candidate) <= 50:
                continue

            if len(candidate.split()) > 5:
                continue

            if not re.search(r"[A-Za-z]", candidate):
                continue

            if "@" in candidate or "http" in candidate.lower():
                continue

            if not re.fullmatch(
                r"[A-Za-z0-9][A-Za-z0-9 .+#/_&()-]*",
                candidate
            ):
                continue

            if any(
                word in candidate.lower().split()
                for word in [
                    "experienced",
                    "developed",
                    "completed",
                    "worked",
                    "responsible"
                ]
            ):
                continue

            additional_skills.setdefault(
                candidate.lower(),
                candidate
            )

    return sorted(
        additional_skills.values(),
        key=str.lower
    )


# Main skill extraction function

def extract_skills(text):

    known_skills, categorized_skills = (
        extract_known_skills(text)
    )

    additional_skills = extract_additional_skills(
        text,
        known_skills
    )

    return {
        "skills": known_skills,
        "total_skills": len(known_skills),
        "categorized_skills": categorized_skills,
        "additional_skills": additional_skills,
        "total_additional_skills": len(additional_skills),
        "total_detected": (
            len(known_skills) + len(additional_skills)
        )
    }