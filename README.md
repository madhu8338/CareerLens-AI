
# CareerLens AI

### AI-Powered Career Intelligence & Job Matching Platform

CareerLens AI is a full-stack career intelligence platform designed to help students, graduates, and job seekers identify suitable career opportunities, understand their skill gaps, and prepare for technical interviews through personalized recommendations.

## Problem Statement

Many students struggle to identify suitable career paths, understand industry-required skills, and prepare effectively for job opportunities.

CareerLens AI addresses these challenges by combining resume analysis, machine learning-based career matching, personalized learning roadmaps, interview preparation, and job tracking within a unified platform.

## Key Features

### 1. AI Resume Analyzer

- PDF resume upload and text extraction.
- Automated technical skill identification.
- Categorized skill analysis.
- Personalized career recommendations.

### 2. Intelligent Career Matching

- TF-IDF vectorization and cosine similarity.
- Skill-based career compatibility scoring.
- Matching against 100 curated career profiles.
- Identification of matched and missing skills.

### 3. Skill Gap Analysis

- Comparison of candidate skills with career requirements.
- Identification of missing technical skills.
- Career readiness insights.

### 4. Personalized Learning Roadmap

- Skill-based learning recommendations.
- Structured learning phases.
- Estimated learning durations.
- Practice activities and learning resources.

### 5. Application Tracker

- Create, update, and manage job applications.
- Track application and interview status.
- View application statistics.
- Secure user-specific application records.

### 6. Interview Preparation

- Career-specific interview questions.
- Easy, Medium, and Hard difficulty levels.
- Technical and HR interview preparation.
- Personalized question recommendations.
- Interactive practice tracking.

### 7. Live Job Opportunities

- Adzuna Job Search API integration.
- Keyword and location-based job search.
- Job type and posting date filters.
- Application tracker integration.
- API response caching.

### 8. Admin Dashboard

- Role-based administrator access.
- Platform statistics and analytics.
- Registered user directory.
- AI knowledge base monitoring.
- System health monitoring.

## AI Knowledge Base

| Resource | Count |
|---|---:|
| Career Profiles | 100 |
| Technical Skill Entries | 1,165 |
| Skill Categories | 29 |
| Learning Profiles | 200 |
| Interview Questions | 881 |
| Interview Topics | 159 |
| Interview Categories | 28 |

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Java 21, Spring Boot |
| AI Service | Python, FastAPI |
| Machine Learning | Scikit-learn, TF-IDF, Cosine Similarity |
| Database | MySQL |
| Authentication | JWT, Spring Security, BCrypt |
| Resume Processing | PyMuPDF |
| External API | Adzuna |
| API Communication | REST APIs, Axios |
| Version Control | Git, GitHub |

## System Architecture

```mermaid
flowchart TD
    A[React Frontend] -->|REST API and JWT| B[Spring Boot Backend]
    B --> C[(MySQL Database)]
    B -->|Internal API Authentication| D[Python FastAPI Service]
    D --> E[Resume Processing]
    D --> F[Career Matching Engine]
    D --> G[Skill and Learning Knowledge Base]
    D --> H[Interview Question Engine]
    D --> I[Adzuna Job Search API]
```

## Security Features

- JWT-based authentication.
- BCrypt password hashing.
- Role-based access control.
- Administrator-only API endpoints.
- Internal API key authentication.
- Environment-based credential management.
- Configurable CORS policies.
- Resume file validation.
- User-specific application data access.

## Project Structure

```text
CareerLens-AI/
├── frontend/
├── backend/
│   └── backend/
├── ai-service/
├── .gitignore
└── README.md
```

## Local Installation

### Prerequisites

- Java 21
- Node.js and npm
- Python
- MySQL
- Git

### Clone the Repository

```bash
git clone https://github.com/madhu8338/CareerLens-AI.git
cd CareerLens-AI
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Python AI Service

```bash
cd ai-service
python -m venv venv
```

Activate the virtual environment and install dependencies.

```bash
pip install -r requirements.txt
python -m uvicorn main:app --port 8000
```

### Java Backend

Create a MySQL database named careerlens.

Configure the required environment variables before
starting the backend.

On Windows:

```powershell
cd backend/backend
.\mvnw.cmd spring-boot:run
```

## Environment Variables

Configure these variables securely in the appropriate
service environment.

| Variable | Purpose |
|---|---|
| DB_URL | MySQL JDBC connection URL |
| DB_USERNAME | Database username |
| DB_PASSWORD | Database password |
| JWT_SECRET | JWT signing secret |
| INTERNAL_API_KEY | Shared Java and Python service secret |
| AI_SERVICE_URL | Python AI service URL |
| FRONTEND_URL | Allowed frontend origin |
| VITE_API_URL | Java backend API URL |
| ADZUNA_APP_ID | Adzuna application ID |
| ADZUNA_APP_KEY | Adzuna application key |

The same INTERNAL_API_KEY must be configured in both
Java and Python environments.

Never commit actual credentials to the repository.

## AI Methodology

CareerLens AI combines skill extraction, TF-IDF
vectorization, cosine similarity, and rule-based
recommendation techniques.

Career compatibility scores represent skill alignment
with curated career profiles and are not predictions
of hiring probability.

## Live Demo

Cloud deployment is in progress.

## Future Enhancements

- Advanced semantic resume analysis.
- AI-powered mock interviews.
- Resume improvement recommendations.
- Expanded career knowledge base.
- Personalized job alerts.
- Persistent learning progress.

## Developer

Madhu

Final-Year B.Tech — Information Technology

GitHub: https://github.com/madhu8338

---

CareerLens AI — Discover Your Skills. Shape Your Career.
