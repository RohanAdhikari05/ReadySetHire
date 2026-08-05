# Service Layer Architecture

## Overview

The service layer contains the core business logic of the application. API routes should remain thin and only be responsible for handling HTTP requests, authentication, validation, and responses. All application-specific logic should be implemented inside services.

```
Client
   │
   ▼
API Route
   │
   ▼
Service Layer
   │
   ├── Database (Prisma)
   └── AI Services
```

---

# Design Principles

- Keep API routes lightweight.
- Separate business logic from HTTP handling.
- Each service should have a single responsibility.
- Services should communicate with other services when required.
- AI providers should never be called directly from API routes.
- Database access should be centralized through services.

---

# Services

## AuthService

### Responsibility

- Authenticate users.
- Retrieve authenticated user.
- Verify Clerk JWT.
- Synchronize Clerk user with the database.

### Methods

- getCurrentUser()
- syncUser()

### Should NOT Handle

- Resume logic
- Interview logic
- AI requests

---

## ResumeService

### Responsibility

Manages uploaded resumes.

### Methods

- uploadResume()
- getResume()
- getUserResumes()
- deleteResume()
- extractText()

### Should NOT Handle

- AI resume analysis
- Job description analysis
- Interview generation

---

## ResumeAnalysisService

### Responsibility

Analyzes extracted resume text using AI.

### Methods

- analyzeResume()
- getLatestAnalysis()
- getAnalysisHistory()

### Workflow

```
Resume
    │
Extract Text
    │
AI Analysis
    │
Structured JSON
    │
Save Analysis
```

### Should NOT Handle

- File uploads
- Authentication
- HTTP requests

---

## JobDescriptionService

### Responsibility

Manages user job descriptions.

### Methods

- createJobDescription()
- getJobDescription()
- getUserJobDescriptions()
- deleteJobDescription()

### Should NOT Handle

- Resume logic
- AI comparison
- Interviews

---

## JDAnalysisService

### Responsibility

Converts raw Job Description into structured data.

### Methods

- analyzeJobDescription()
- getLatestAnalysis()

### Workflow

```
Raw JD
   │
AI Analysis
   │
Structured Requirements
   │
Store Analysis
```

---

## ComparisonService

### Responsibility

Compares Resume Analysis with Job Description Analysis.

### Methods

- createComparison()
- getComparison()
- getUserComparisons()
- deleteComparison()

### Workflow

```
Resume Analysis
        +
JD Analysis
        │
        ▼
Generate Comparison
        │
        ▼
Store Results
```

### Generates

- Matching Skills
- Missing Skills
- ATS Improvements
- Resume Improvements
- Project Improvements
- Learning Priorities
- Overall Match Score

### Should NOT Handle

- AI provider implementation
- Interview generation

---

## InterviewService

### Responsibility

Manages interview sessions and conversation flow.

### Methods

- createSession()
- getSession()
- getUserSessions()
- sendMessage()
- endInterview()

### Workflow

```
Resume Analysis
      +
JD Analysis
      +
Comparison
      +
Conversation History
      │
      ▼
Generate Next Question
```

### Should NOT Handle

- Feedback generation
- Resume upload

---

## FeedbackService

### Responsibility

Generates interview feedback after an interview ends.

### Methods

- generateFeedback()
- getFeedback()

### Generates

- Technical Strengths
- Weaknesses
- Communication Feedback
- Answer Improvements
- Study Topics
- Overall Performance

---

# AI Services

The application should never communicate directly with OpenAI (or any future AI provider).

Instead, all AI interactions should go through a dedicated AI layer.

## AIService

### Responsibility

Acts as the central interface for AI providers.

### Purpose

- Send prompts
- Receive responses
- Handle provider configuration
- Make provider replacement easy

Future providers may include:

- OpenAI
- Gemini
- Claude
- Local Models

---

## ResumeAnalysisAIService

Generates structured resume analysis.

---

## JDAnalysisAIService

Generates structured job description analysis.

---

## ComparisonAIService

Generates Resume vs JD comparison.

---

## InterviewEngineService

Generates the next interview question dynamically using:

- Resume Analysis
- JD Analysis
- Comparison
- Conversation History
- Difficulty Level

---

## FeedbackGenerationService

Creates the final interview report from the complete interview conversation.

---

# Service Communication

```
API Route
      │
      ▼
Domain Service
      │
      ├── Prisma
      ├── Other Services
      └── AI Services
```

Example:

```
POST /comparison

        │
        ▼

ComparisonService

        │
        ├── ResumeAnalysisService
        ├── JDAnalysisService
        └── ComparisonAIService

        │
        ▼

Database
```

---

# Responsibilities Summary

| Service | Responsibility |
|----------|---------------|
| AuthService | Authentication & user management |
| ResumeService | Resume upload & management |
| ResumeAnalysisService | AI resume analysis |
| JobDescriptionService | Job description management |
| JDAnalysisService | AI job description analysis |
| ComparisonService | Resume vs JD comparison |
| InterviewService | Interview session management |
| FeedbackService | Interview feedback generation |
| AIService | Common AI provider abstraction |
| InterviewEngineService | Dynamic interview generation |

---

# Architecture Benefits

- Clear separation of concerns.
- Modular and scalable structure.
- Thin API routes.
- Reusable business logic.
- Easy testing.
- Easy AI provider replacement.
- Easier future feature expansion.
- Production-oriented architecture.