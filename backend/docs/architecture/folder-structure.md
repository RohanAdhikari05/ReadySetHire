# Folder Structure

## Overview

ReadySetHire follows a feature-oriented architecture with clear separation of concerns. The application is organized into modules based on responsibility rather than framework-specific conventions.

Goals:

- Scalable architecture
- Easy navigation
- Feature isolation
- Reusable components
- Provider-independent AI integration
- Production-ready organization

---

# Project Structure

```
ReadySetHire
│
├── app/
│   ├── (auth)/
│   ├── (dashboard)/
│   │
│   ├── api/
│   │   └── v1/
│   │       ├── auth/
│   │       ├── resumes/
│   │       ├── job-descriptions/
│   │       ├── comparisons/
│   │       ├── interviews/
│   │       └── profile/
│   │
│   ├── resumes/
│   ├── job-descriptions/
│   ├── comparisons/
│   ├── interviews/
│   ├── feedback/
│   ├── profile/
│   └── settings/
│
├── components/
│   ├── ui/
│   ├── forms/
│   ├── layouts/
│   ├── dashboard/
│   ├── resume/
│   ├── interview/
│   ├── comparison/
│   └── feedback/
│
├── services/
│   ├── auth.service.ts
│   ├── resume.service.ts
│   ├── resume-analysis.service.ts
│   ├── job-description.service.ts
│   ├── jd-analysis.service.ts
│   ├── comparison.service.ts
│   ├── interview.service.ts
│   ├── feedback.service.ts
│   │
│   └── ai/
│       ├── ai.service.ts
│       ├── resume-ai.service.ts
│       ├── jd-ai.service.ts
│       ├── comparison-ai.service.ts
│       ├── interview-ai.service.ts
│       └── feedback-ai.service.ts
│
├── repositories/
│   ├── user.repository.ts
│   ├── resume.repository.ts
│   ├── job-description.repository.ts
│   ├── comparison.repository.ts
│   ├── interview.repository.ts
│   └── feedback.repository.ts
│
├── lib/
│   ├── prisma.ts
│   ├── auth.ts
│   ├── upload.ts
│   └── logger.ts
│
├── prompts/
│   ├── resume-analysis.prompt.ts
│   ├── jd-analysis.prompt.ts
│   ├── comparison.prompt.ts
│   ├── interview.prompt.ts
│   └── feedback.prompt.ts
│
├── schemas/
│   ├── resume.schema.ts
│   ├── jd.schema.ts
│   ├── comparison.schema.ts
│   ├── interview.schema.ts
│   └── feedback.schema.ts
│
├── validators/
│   ├── resume.validator.ts
│   ├── jd.validator.ts
│   └── interview.validator.ts
│
├── types/
│
├── hooks/
│
├── stores/
│
├── utils/
│
├── constants/
│
├── prisma/
│
├── public/
│
├── docs/
│   └── architecture/
│
└── tests/
    ├── unit/
    ├── integration/
    └── e2e/
```

---

# Folder Responsibilities

## app/

Contains all routes, pages, layouts and API handlers.

Should only contain routing logic.

---

## components/

Reusable UI components.

No business logic.

---

## services/

Business logic.

Responsible for:

- Authentication
- Resume management
- Interview engine
- AI orchestration

---

## repositories/

Responsible only for database operations.

Example:

```
ResumeService

↓

ResumeRepository

↓

Prisma

↓

PostgreSQL
```

Repositories prevent Prisma from spreading throughout the project.

---

## prompts/

Stores all AI prompt templates.

Each prompt is versioned independently.

---

## schemas/

Defines structured AI output schemas.

Used for validation.

---

## validators/

Request validation.

AI response validation.

Business validation.

---

## lib/

Infrastructure.

Examples:

- Prisma
- Clerk
- Logging
- Upload utilities

---

## hooks/

Reusable React hooks.

---

## stores/

Global client state.

---

## utils/

Pure utility functions.

---

## constants/

Application constants.

Enums.

Configuration.

---

## tests/

Organized by testing level.

- Unit
- Integration
- End-to-End

---

# Layered Architecture

```
Pages

↓

API Routes

↓

Services

↓

Repositories

↓

Database
```

AI flow

```
Services

↓

AI Services

↓

Prompt Templates

↓

AI Provider
```

---

# Import Direction

Allowed

```
Page

↓

Service

↓

Repository

↓

Database
```

Not Allowed

```
Repository

↓

Service
```

or

```
Component

↓

Repository
```

Always move downward through the architecture.

---

# Benefits

- Modular
- Scalable
- Easy to test
- Easy to replace AI providers
- Clear responsibilities
- Minimal coupling
- Production-oriented structure