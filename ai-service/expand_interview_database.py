
import json
from pathlib import Path
from collections import Counter

BASE_DIR = Path(__file__).resolve().parent

DATABASE = BASE_DIR / "interview_questions.json"

with DATABASE.open("r", encoding="utf-8") as file:
    questions = json.load(file)


new_questions = [

    (
        "Java", "Programming", "Easy",
        "What is the difference between an interface and an abstract class?",
        "An interface defines a contract and can support default methods. An abstract class can contain instance state, constructors and implemented methods."
    ),

    (
        "Java", "Programming", "Medium",
        "When would you use an ArrayList instead of a LinkedList?",
        "ArrayList provides efficient indexed access and is generally preferable for iteration. LinkedList supports efficient insertion or removal at an already located node."
    ),

    (
        "Java", "Programming", "Hard",
        "How does ConcurrentHashMap support concurrent access?",
        "It uses concurrent algorithms, atomic operations and fine-grained synchronization to allow multiple threads to access and update the map safely."
    ),

    (
        "Python", "Programming", "Easy",
        "What is the difference between a set and a dictionary?",
        "A set stores unique elements, while a dictionary stores key-value pairs with unique keys."
    ),

    (
        "Python", "Programming", "Medium",
        "Why are mutable default function arguments dangerous?",
        "Default arguments are evaluated once when the function is defined. Mutating a default list or dictionary can affect subsequent calls. Use None and create a new object inside the function."
    ),

    (
        "Python", "Programming", "Hard",
        "How would you process a file larger than available memory?",
        "Read the file incrementally using iteration or chunks, process each portion and avoid storing the entire dataset in memory."
    ),

    (
        "React", "Frontend", "Easy",
        "What is a controlled input in React?",
        "A controlled input receives its value from React state and updates that state through an event handler."
    ),

    (
        "React", "Frontend", "Medium",
        "When should you use useMemo?",
        "Use useMemo to cache an expensive calculation or maintain a useful stable reference when dependencies have not changed. Avoid unnecessary memoization."
    ),

    (
        "React", "Frontend", "Hard",
        "How would you investigate unnecessary component re-renders?",
        "Use React DevTools Profiler, examine changing props and context values, and optimize expensive components using appropriate memoization and state placement."
    ),

    (
        "Spring Boot", "Backend", "Easy",
        "What is the purpose of the RestController annotation?",
        "It combines controller behavior with response-body serialization, allowing methods to return API response data directly."
    ),

    (
        "Spring Boot", "Backend", "Medium",
        "How do you handle exceptions globally in a REST API?",
        "Use ControllerAdvice with ExceptionHandler methods to convert exceptions into consistent HTTP responses without exposing internal implementation details."
    ),

    (
        "Spring Boot", "Backend", "Hard",
        "What is the N+1 query problem in JPA?",
        "It occurs when one query loads a collection of entities and additional queries load their relationships individually. Fetch joins, entity graphs or appropriate projections can reduce unnecessary queries."
    ),

    (
        "SQL", "Database", "Easy",
        "What is the difference between INNER JOIN and LEFT JOIN?",
        "INNER JOIN returns matching rows from both tables. LEFT JOIN also retains unmatched rows from the left table with null values for right-table columns."
    ),

    (
        "SQL", "Database", "Medium",
        "How would you identify duplicate email addresses in a users table?",
        "Group rows by email and use HAVING COUNT(*) greater than one: SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1."
    ),

    (
        "SQL", "Database", "Hard",
        "How would you retrieve the second highest distinct salary?",
        "Use DENSE_RANK over salary ordered descending in a subquery or common table expression, then select rows whose rank is two."
    ),

    (
        "Machine Learning", "AI & ML", "Easy",
        "What is the difference between classification and regression?",
        "Classification predicts categories, while regression predicts continuous numerical values."
    ),

    (
        "Machine Learning", "AI & ML", "Medium",
        "When is precision more important than recall?",
        "Precision is important when false positive predictions are particularly costly. The appropriate metric depends on the consequences of different errors."
    ),

    (
        "Machine Learning", "AI & ML", "Hard",
        "How would you evaluate a classifier on an imbalanced dataset?",
        "Use appropriate stratified validation, inspect per-class precision and recall, F1 scores, confusion matrices and precision-recall curves instead of relying only on accuracy."
    ),

    (
        "Selenium", "Software Testing", "Easy",
        "What is the purpose of a locator in Selenium?",
        "A locator identifies an element on a webpage using attributes or expressions such as ID, CSS selectors or XPath."
    ),

    (
        "Selenium", "Software Testing", "Medium",
        "What is the Page Object Model?",
        "It organizes element locators and page interactions into reusable page classes, separating test scenarios from UI implementation details."
    ),

    (
        "Selenium", "Software Testing", "Hard",
        "How would you handle a StaleElementReferenceException?",
        "Identify why the DOM changed, locate the element again after the appropriate condition is satisfied, and avoid relying on outdated element references."
    ),

    (
        "Docker", "DevOps", "Easy",
        "What is the difference between an image and a container?",
        "An image is a packaged application template. A container is an isolated running or stopped instance created from that image."
    ),

    (
        "Docker", "DevOps", "Medium",
        "Why are Docker volumes used?",
        "Volumes preserve data independently of a container's writable layer and allow data to remain available when containers are replaced."
    ),

    (
        "Docker", "DevOps", "Hard",
        "How would you reduce the size of a production Docker image?",
        "Use multi-stage builds, suitable small base images, a dockerignore file and copy only required runtime dependencies and artifacts."
    ),

    (
        "Security", "Security", "Easy",
        "What is SQL injection?",
        "SQL injection occurs when untrusted input changes the structure of a database query. Parameterized queries help prevent it."
    ),

    (
        "Security", "Security", "Medium",
        "What is JWT expiration and why is it important?",
        "The expiration claim limits how long a token can be accepted. The server must verify the signature and expiration before granting access."
    ),

    (
        "Security", "Security", "Hard",
        "How would you prevent one authenticated user from accessing another user's records?",
        "Derive identity from verified authentication and enforce record ownership in every protected query or operation. Test access using separate accounts."
    ),

    (
        "HR", "HR", "Easy",
        "Why should we hire you?",
        "Explain how your relevant skills, real projects, learning ability and achievements match the position. Support your claims with specific examples."
    ),

    (
        "HR", "HR", "Medium",
        "Tell me about a mistake you made and what you learned.",
        "Describe a genuine mistake, take responsibility, explain how you corrected it and describe the steps you took to prevent recurrence."
    ),

    (
        "HR", "HR", "Hard",
        "How would you handle multiple tasks with conflicting deadlines?",
        "Assess urgency, impact and dependencies. Communicate with stakeholders, agree on priorities, break work into manageable tasks and provide progress updates."
    )

]


existing_text = {
    item["question"].strip().casefold()
    for item in questions
}

next_id = max(
    (item["id"] for item in questions),
    default=0
) + 1

added = 0

for topic, category, difficulty, question, answer in new_questions:

    normalized = question.strip().casefold()

    if normalized in existing_text:
        continue

    questions.append({

        "id": next_id,
        "topic": topic,
        "category": category,
        "difficulty": difficulty,
        "question": question,
        "answer": answer

    })

    existing_text.add(normalized)

    next_id += 1

    added += 1


# Validate unique question IDs

ids = [item["id"] for item in questions]

assert len(ids) == len(set(ids)), "Duplicate IDs detected"


# Save updated database

temporary_file = DATABASE.with_suffix(".tmp")

with temporary_file.open("w", encoding="utf-8") as file:

    json.dump(
        questions,
        file,
        indent=2,
        ensure_ascii=False
    )

temporary_file.replace(DATABASE)


# Display updated statistics

print("Database expansion successful!")

print("New questions added:", added)

print("Total questions:", len(questions))

print("Total topics:", len({
    item["topic"] for item in questions
}))

print("Difficulty distribution:", dict(Counter(
    item["difficulty"] for item in questions
)))
