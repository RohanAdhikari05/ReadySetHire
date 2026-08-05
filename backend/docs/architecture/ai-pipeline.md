# AI Pipeline

## Overview

ReadySetHire uses a modular AI pipeline where each stage has a single responsibility. Instead of relying on one large prompt, the application processes data through multiple specialized AI services.

This approach improves:

- Maintainability
- Reliability
- Cost efficiency
- Prompt optimization
- Future scalability

---

# Complete AI Workflow

```
Resume PDF
      │
      ▼
Extract Text
      │
      ▼
Resume Analysis
      │
      ▼
Structured Resume Data

Job Description
      │
      ▼
JD Analysis
      │
      ▼
Structured JD Data

Structured Resume
        +
Structured JD
        │
        ▼
Comparison Engine
        │
        ▼
Recommendations

User Starts Interview
        │
        ▼
Interview Engine
        │
        ▼
Conversation History
        │
        ▼
Feedback Engine
```

---

# Stage 1 — Resume Extraction

## Input

PDF Resume

## Process

- Extract text
- Preserve formatting where possible
- Store raw text

## Output

```
Raw Resume Text
```

Stored In

```
Resume
```

---

# Stage 2 — Resume Analysis

## Input

Raw Resume Text

## Responsibility

Convert an unstructured resume into structured information.

Extract:

- Skills
- Technologies
- Programming Languages
- Frameworks
- Projects
- Experience
- Education
- Certifications
- Achievements
- Strengths
- Weaknesses
- Missing Information

Store:

```
ResumeAnalysis
```

Output Format

Structured JSON

---

# Stage 3 — Job Description Analysis

## Input

Raw Job Description

Extract

- Required Skills
- Preferred Skills
- Technologies
- Responsibilities
- Experience Requirements
- ATS Keywords
- Soft Skills

Store

```
JDAnalysis
```

Output

Structured JSON

---

# Stage 4 — Resume vs Job Description Comparison

Inputs

- Resume Analysis
- JD Analysis

Purpose

Evaluate how well the resume matches the job.

Generate

- Match Score
- Matching Skills
- Missing Skills
- Missing Requirements
- ATS Improvements
- Resume Improvements
- Project Improvements
- Learning Priorities

Store

```
Comparison
```

---

# Stage 5 — Interview Preparation

Inputs

- Resume Analysis
- JD Analysis
- Comparison
- Selected Difficulty

Prepare interview context before the interview starts.

The AI should understand:

- Candidate background
- Target role
- Strengths
- Weaknesses
- Missing skills

Output

Interview Context

---

# Stage 6 — Interview Engine

Inputs

- Interview Context
- Conversation History
- User's Latest Answer

Goal

Generate the next best interview question.

Rules

- Ask one question at a time.
- Never generate the full interview.
- Use previous answers.
- Ask follow-up questions.
- Challenge vague responses.
- Adapt difficulty.
- Explore projects deeply.
- Ask implementation questions.
- Ask system design questions when appropriate.

Store

Conversation History

---

# Stage 7 — Feedback Generation

Input

Complete Interview Conversation

Generate

- Technical Feedback
- Communication Feedback
- Strong Answers
- Weak Answers
- Improved Answers
- Study Recommendations
- Interview Summary

Store

```
Feedback
```

---

# AI Services

Each stage has its own dedicated service.

```
ResumeAnalysisAIService

↓

JDAnalysisAIService

↓

ComparisonAIService

↓

InterviewEngineService

↓

FeedbackGenerationService
```

Each service has:

- Prompt Template
- Input Schema
- Output Schema
- Validation

---

# Prompt Management

Prompts should not be hardcoded.

```
prompts/

├── resume-analysis.prompt.ts
├── jd-analysis.prompt.ts
├── comparison.prompt.ts
├── interview.prompt.ts
└── feedback.prompt.ts
```

Each prompt should have:

- System Prompt
- User Prompt Template
- Version

Prompt versions should be stored in the database to make analyses reproducible.

---

# Structured AI Output

Every AI response must return structured JSON.

Never rely on parsing free-form paragraphs.

Example

```
Resume Text

↓

AI

↓

{
    "skills": [],
    "projects": [],
    "experience": [],
    "strengths": [],
    "missingInformation": []
}
```

Structured outputs make frontend rendering and database storage reliable.

---

# AI Provider Layer

Application

↓

AI Services

↓

AI Provider

↓

OpenAI / Gemini / Claude

The rest of the application should never know which provider is being used.

This abstraction makes replacing providers easy.

---

# Error Handling

Possible failures

- PDF extraction failed
- AI timeout
- Invalid AI response
- Schema validation failed
- Provider unavailable

Each stage should fail independently and return meaningful errors.

---

# AI Pipeline Principles

- One responsibility per AI call
- Structured outputs only
- Validate every AI response
- Separate prompts from business logic
- Store raw input and processed output
- Keep providers replaceable
- Version prompts
- Log AI failures
- Minimize unnecessary AI calls
- Cache reusable analyses where appropriate

---

# Future Extensions

The pipeline should support adding:

- Voice interviews
- Video interviews
- Coding interviews
- Company-specific interview modes
- Multiple AI providers
- Personalized learning plans
- AI resume rewriting
- Cover letter generation
- Interview analytics
- Recruiter mode