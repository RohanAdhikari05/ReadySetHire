# REST API Design

## Overview

The REST API acts as the communication layer between the frontend and backend. It follows RESTful principles, uses JWT-based authentication, and delegates all business logic to the Service Layer.

---

# API Principles

- RESTful resource-oriented endpoints
- Stateless requests
- JWT Authentication (Clerk)
- JSON request/response format
- Proper HTTP status codes
- Versioned APIs (`/api/v1`)
- Thin API routes
- Business logic handled in services
- Consistent error handling

---

# Base URL

```http
/api/v1
```

---

# Authentication

All protected routes require:

```http
Authorization: Bearer <JWT_TOKEN>
```

---

# Authentication APIs

## Get Current User

```http
GET /api/v1/auth/me
```

### Authentication

Required

### Service

```
AuthService.getCurrentUser()
```

### Response

```json
{
  "success": true,
  "data": {
    "user": {}
  }
}
```

---

# Resume APIs

## Upload Resume

```http
POST /api/v1/resumes
```

### Purpose

- Upload PDF
- Extract text
- Store resume

### Authentication

Required

### Content Type

```
multipart/form-data
```

### Service

```
ResumeService.uploadResume()
```

---

## Get User Resumes

```http
GET /api/v1/resumes
```

Returns all resumes belonging to the authenticated user.

---

## Get Resume

```http
GET /api/v1/resumes/:resumeId
```

Returns a single resume.

---

## Delete Resume

```http
DELETE /api/v1/resumes/:resumeId
```

Deletes a resume.

---

# Resume Analysis APIs

## Analyze Resume

```http
POST /api/v1/resumes/:resumeId/analyze
```

### Purpose

Generate structured Resume Analysis.

### Service

```
ResumeAnalysisService.analyzeResume()
```

---

## Get Latest Resume Analysis

```http
GET /api/v1/resumes/:resumeId/analysis/latest
```

Returns the most recent analysis.

---

## Get Analysis History

```http
GET /api/v1/resumes/:resumeId/analysis
```

Returns previous analyses.

---

# Job Description APIs

## Create Job Description

```http
POST /api/v1/job-descriptions
```

### Request Body

```json
{
  "title": "",
  "company": "",
  "description": ""
}
```

---

## Get User Job Descriptions

```http
GET /api/v1/job-descriptions
```

---

## Get Job Description

```http
GET /api/v1/job-descriptions/:jobDescriptionId
```

---

## Delete Job Description

```http
DELETE /api/v1/job-descriptions/:jobDescriptionId
```

---

# Job Description Analysis APIs

## Analyze Job Description

```http
POST /api/v1/job-descriptions/:jobDescriptionId/analyze
```

### Service

```
JDAnalysisService.analyzeJobDescription()
```

---

## Get Latest JD Analysis

```http
GET /api/v1/job-descriptions/:jobDescriptionId/analysis/latest
```

---

# Comparison APIs

## Create Comparison

```http
POST /api/v1/comparisons
```

### Request Body

```json
{
  "resumeId": "",
  "jobDescriptionId": ""
}
```

### Workflow

```
Resume Analysis
       +
JD Analysis
       │
       ▼
Comparison
```

### Service

```
ComparisonService.createComparison()
```

---

## Get Comparison

```http
GET /api/v1/comparisons/:comparisonId
```

---

## Get User Comparisons

```http
GET /api/v1/comparisons
```

---

## Delete Comparison

```http
DELETE /api/v1/comparisons/:comparisonId
```

---

# Interview APIs

## Start Interview

```http
POST /api/v1/interviews
```

### Request Body

```json
{
  "comparisonId": "",
  "difficulty": "easy"
}
```

### Returns

- Interview Session
- First AI Interview Question

### Service

```
InterviewService.createSession()
```

---

## Get Interview Session

```http
GET /api/v1/interviews/:sessionId
```

Returns interview details and conversation history.

---

## Send Message

```http
POST /api/v1/interviews/:sessionId/messages
```

### Request Body

```json
{
  "message": ""
}
```

### Response

```json
{
  "reply": ""
}
```

### Service

```
InterviewService.sendMessage()
```

---

## End Interview

```http
POST /api/v1/interviews/:sessionId/end
```

Marks the interview as completed.

---

# Feedback APIs

## Generate Feedback

```http
POST /api/v1/interviews/:sessionId/feedback
```

Generates interview feedback from the complete conversation.

### Service

```
FeedbackService.generateFeedback()
```

---

## Get Feedback

```http
GET /api/v1/interviews/:sessionId/feedback
```

Returns the stored feedback report.

---

# Profile APIs

## Get Profile

```http
GET /api/v1/profile
```

Returns authenticated user information.

---

## Update Profile

```http
PATCH /api/v1/profile
```

Updates user profile information.

---

# Standard Response Format

## Success Response

```json
{
  "success": true,
  "data": {}
}
```

---

## Error Response

```json
{
  "success": false,
  "error": {
    "message": "",
    "code": ""
  }
}
```

---

# HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Validation Error |
| 500 | Internal Server Error |

---

# Service Mapping

| API Module | Service |
|------------|---------|
| Authentication | AuthService |
| Resume | ResumeService |
| Resume Analysis | ResumeAnalysisService |
| Job Description | JobDescriptionService |
| JD Analysis | JDAnalysisService |
| Comparison | ComparisonService |
| Interview | InterviewService |
| Feedback | FeedbackService |

---

# Pagination

List endpoints should support pagination.

Example:

```http
GET /api/v1/resumes?page=1&limit=10
GET /api/v1/job-descriptions?page=1&limit=10
GET /api/v1/comparisons?page=1&limit=10
GET /api/v1/interviews?page=1&limit=10
```

---

# Filtering & Sorting

Supported where applicable.

Example:

```http
GET /api/v1/interviews?status=completed&sort=createdAt:desc
```

---

# Idempotent AI Analysis

Avoid unnecessary AI requests by reusing previous analyses when appropriate.

Example:

```http
POST /api/v1/resumes/:resumeId/analyze?force=false
```

- `force=false` → Return the latest analysis if one already exists.
- `force=true` → Generate a fresh analysis using the latest prompt/model.

---

# API Flow

```
Client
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
   ├── Database
   └── AI Services
   │
   ▼
Response
```

---

# Design Goals

- Thin controllers
- Service-oriented architecture
- Consistent API contracts
- Provider-independent AI integration
- Scalable endpoint structure
- Production-ready backend design
- Easy future expansion for mobile apps, admin panel, and third-party integrations