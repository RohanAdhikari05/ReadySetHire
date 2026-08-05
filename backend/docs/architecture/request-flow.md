# Complete Request Flow

## Overview

This document describes how requests move through ReadySetHire from the frontend to the backend, AI services, database, and back to the user.

The application follows a layered architecture where each layer has a single responsibility.

```
Browser
    │
    ▼
Frontend
    │
    ▼
API Route
    │
Authentication
    │
Validation
    │
    ▼
Service Layer
    │
    ├── Repository
    ├── AI Services
    └── External Services
    │
    ▼
Database
    │
    ▼
Response
```

---

# Flow 1 — Resume Upload

```
User
 │
 ▼
Select Resume PDF
 │
 ▼
POST /api/v1/resumes
 │
 ▼
Resume API Route
 │
 ▼
Authentication
 │
 ▼
ResumeService.uploadResume()
 │
 ▼
Extract Resume Text
 │
 ▼
ResumeRepository.save()
 │
 ▼
PostgreSQL
 │
 ▼
Success Response
```

Result

- Resume stored
- Raw text extracted
- Ready for AI analysis

---

# Flow 2 — Resume Analysis

```
User
 │
 ▼
Analyze Resume
 │
 ▼
POST /resumes/:id/analyze
 │
 ▼
ResumeAnalysisService
 │
 ▼
ResumeRepository
 │
 ▼
Fetch Resume Text
 │
 ▼
ResumeAIService
 │
 ▼
Prompt Template
 │
 ▼
AI Provider
 │
 ▼
Structured JSON
 │
 ▼
Schema Validation
 │
 ▼
ResumeAnalysisRepository
 │
 ▼
Database
 │
 ▼
Response
```

Result

- Structured resume analysis stored

---

# Flow 3 — Job Description Analysis

```
User
 │
 ▼
Create Job Description
 │
 ▼
POST /job-descriptions
 │
 ▼
Database
 │
 ▼
Analyze JD
 │
 ▼
JDAnalysisService
 │
 ▼
AI Provider
 │
 ▼
Structured JSON
 │
 ▼
Validation
 │
 ▼
Database
```

Result

- Structured job requirements stored

---

# Flow 4 — Resume Comparison

```
Resume Analysis
        +
JD Analysis
        │
        ▼
ComparisonService
        │
        ▼
ComparisonAIService
        │
        ▼
Prompt
        │
        ▼
AI Provider
        │
        ▼
Comparison JSON
        │
        ▼
Validation
        │
        ▼
ComparisonRepository
        │
        ▼
Database
```

Output

- Match Score
- Missing Skills
- Resume Improvements
- ATS Improvements
- Project Improvements
- Learning Priorities

---

# Flow 5 — Start Interview

```
User
 │
 ▼
Start Interview
 │
 ▼
POST /interviews
 │
 ▼
InterviewService
 │
 ▼
Fetch Comparison
 │
 ▼
Create Interview Session
 │
 ▼
InterviewEngineService
 │
 ▼
Prompt
 │
 ▼
AI Provider
 │
 ▼
First Question
 │
 ▼
Database
 │
 ▼
Frontend
```

Result

- Interview session created
- First question returned

---

# Flow 6 — Interview Conversation

```
User Answer
 │
 ▼
POST /messages
 │
 ▼
InterviewService
 │
 ▼
Save User Message
 │
 ▼
Fetch Conversation History
 │
 ▼
InterviewAIService
 │
 ▼
Prompt
 │
 ▼
AI Provider
 │
 ▼
Next Question
 │
 ▼
Save AI Message
 │
 ▼
Frontend
```

This repeats until the interview ends.

---

# Flow 7 — Generate Feedback

```
Interview Ends
 │
 ▼
POST /feedback
 │
 ▼
FeedbackService
 │
 ▼
Fetch Conversation
 │
 ▼
FeedbackAIService
 │
 ▼
Prompt
 │
 ▼
AI Provider
 │
 ▼
Structured Feedback
 │
 ▼
Validation
 │
 ▼
Database
 │
 ▼
Frontend
```

Result

- Technical Feedback
- Communication Feedback
- Improved Answers
- Study Plan
- Overall Summary

---

# Layer Interaction

```
Frontend
    │
    ▼
API Routes
    │
    ▼
Services
    │
    ├── Repositories
    │       │
    │       ▼
    │   PostgreSQL
    │
    └── AI Services
            │
            ▼
      Prompt Templates
            │
            ▼
       AI Provider
```

---

# Request Lifecycle

```
HTTP Request
        │
Authentication
        │
Authorization
        │
Validation
        │
Business Logic
        │
Repository
        │
Database
        │
AI Processing (if required)
        │
Schema Validation
        │
Response Formatting
        │
HTTP Response
```

---

# Error Handling

Every request follows the same error flow.

```
Request
 │
 ▼
Authentication
 │
 ├── 401 Unauthorized
 │
 ▼
Validation
 │
 ├── 400 Bad Request
 │
 ▼
Business Logic
 │
 ├── 404 Not Found
 ├── 409 Conflict
 ├── 403 Forbidden
 │
 ▼
AI Layer
 │
 ├── AI Timeout
 ├── Invalid Output
 ├── Provider Error
 │
 ▼
500 Internal Server Error
```

---

# Logging

Every important operation should be logged.

Examples

- User login
- Resume uploaded
- Resume analyzed
- JD analyzed
- Comparison generated
- Interview started
- Interview completed
- Feedback generated
- AI failures

---

# Architecture Summary

```
User
 │
 ▼
Frontend
 │
 ▼
API Routes
 │
 ▼
Authentication
 │
 ▼
Validation
 │
 ▼
Services
 │
 ├─────────────┐
 ▼             ▼
Repositories   AI Services
 │             │
 ▼             ▼
Database    AI Provider
 │             │
 └──────┬──────┘
        ▼
   Structured Response
        │
        ▼
     Frontend
```

---

# Production Design Principles

- Layered Architecture
- Separation of Concerns
- Repository Pattern
- Service-Oriented Design
- Stateless REST APIs
- Provider-Independent AI Layer
- Structured AI Outputs
- Schema Validation
- Modular Prompt System
- Versioned APIs
- Feature-Based Organization
- Production-Ready Scalability