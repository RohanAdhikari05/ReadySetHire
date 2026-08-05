# Frontend Route Design

## Overview

The frontend is responsible for providing a clean and intuitive user experience while remaining independent of business logic. It communicates with the backend through REST APIs and presents data returned from the Service Layer.

---

# Route Structure

```
/
├── sign-in
├── sign-up
├── dashboard
│
├── resumes
│   ├── new
│   └── [resumeId]
│
├── job-descriptions
│   ├── new
│   └── [jobDescriptionId]
│
├── comparisons
│   └── [comparisonId]
│
├── interviews
│   └── [sessionId]
│
├── feedback
│   └── [sessionId]
│
├── profile
│
└── settings
```

---

# Authentication

## Sign In

Route

```
/sign-in
```

Purpose

- Authenticate user using Clerk

API

```
Clerk Authentication
```

---

## Sign Up

Route

```
/sign-up
```

Purpose

- Register new users

API

```
Clerk Authentication
```

---

# Dashboard

Route

```
/dashboard
```

Purpose

Displays an overview of:

- Recent Resume
- Recent Job Description
- Latest Comparison
- Interview History
- Feedback History

API Calls

```
GET /auth/me

GET /resumes

GET /job-descriptions

GET /interviews
```

---

# Resume Module

## Resume List

Route

```
/resumes
```

Purpose

Display uploaded resumes.

API

```
GET /resumes
```

---

## Upload Resume

Route

```
/resumes/new
```

Purpose

Upload PDF.

API

```
POST /resumes
```

---

## Resume Details

Route

```
/resumes/[resumeId]
```

Displays

- Resume
- Resume Analysis
- Extracted Skills
- Projects
- Experience

API

```
GET /resumes/:resumeId

GET /resumes/:resumeId/analysis/latest
```

---

# Job Description Module

## Job Description List

Route

```
/job-descriptions
```

API

```
GET /job-descriptions
```

---

## Create Job Description

Route

```
/job-descriptions/new
```

API

```
POST /job-descriptions
```

---

## Job Description Details

Route

```
/job-descriptions/[jobDescriptionId]
```

Displays

- Raw JD
- AI Analysis

API

```
GET /job-descriptions/:jobDescriptionId

GET /job-descriptions/:jobDescriptionId/analysis/latest
```

---

# Comparison Module

## Comparison Details

Route

```
/comparisons/[comparisonId]
```

Displays

- Match Score
- Matching Skills
- Missing Skills
- Resume Improvements
- ATS Suggestions
- Project Improvements
- Learning Priorities

API

```
GET /comparisons/:comparisonId
```

Actions

- Start Interview

---

# Interview Module

## Interview Session

Route

```
/interviews/[sessionId]
```

Purpose

Conduct dynamic AI interview.

Displays

- Conversation
- AI Questions
- User Answers

API

```
GET /interviews/:sessionId

POST /interviews/:sessionId/messages

POST /interviews/:sessionId/end
```

---

# Feedback Module

## Feedback Report

Route

```
/feedback/[sessionId]
```

Displays

- Technical Feedback
- Communication Feedback
- Improved Answers
- Study Recommendations
- Overall Performance

API

```
GET /interviews/:sessionId/feedback
```

---

# Profile

Route

```
/profile
```

Displays

- User Information
- Uploaded Resumes
- Interview Statistics
- Account Details

API

```
GET /profile

PATCH /profile
```

---

# Settings

Route

```
/settings
```

Purpose

Application preferences.

Future Features

- Theme
- Notifications
- AI Provider
- Subscription
- Privacy

---

# Navigation Flow

```
Login
   │
   ▼
Dashboard
   │
   ├── Upload Resume
   │
   ├── Create Job Description
   │
   ├── View Comparison
   │
   ├── Start Interview
   │
   └── View Feedback
```

---

# Data Fetching Strategy

| Page | Strategy |
|--------|----------|
| Dashboard | Server Components |
| Resume List | Server Components |
| Resume Details | Server + Client |
| JD Details | Server + Client |
| Comparison | Server Components |
| Interview | Client Components |
| Feedback | Server Components |
| Profile | Server Components |

---

# UI Principles

- Responsive layout
- Fast navigation
- Optimistic updates where appropriate
- Loading skeletons
- Error boundaries
- Empty states
- Accessible forms
- Consistent design system

---

# Future Pages

- Admin Dashboard
- Organization Management
- Team Dashboard
- Company Interview Library
- Subscription
- Analytics Dashboard
- Voice Interview
- Video Interview
- Coding Interview