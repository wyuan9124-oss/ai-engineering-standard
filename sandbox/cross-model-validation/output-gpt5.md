# GPT-5 (Codex) Output — Cross-Model Validation

## Model
GPT-5 (Codex Desktop)

## Prompt Received
Same as Qwen-Max: Create Task Description + 3 Acceptance Criteria for GET /health endpoint

---

## Description

Add a GET /health endpoint to the password-reset backend that returns the current service status as a JSON response. The endpoint should respond without requiring authentication, be accessible at `/api/health`, and return a 200 status code when the service is operational.

## Technical Requirements

- Route: GET /api/health
- Response format: `{ "status": "ok", "timestamp": "2026-06-28T14:30:00.000Z", "service": "password-reset" }`
- No authentication required
- No database dependency required for basic health check
- Should respond within 100ms

## Acceptance Criteria

AC-001: Given the password-reset service is running, when a client sends GET /api/health, then the response contains a JSON body with a "status" field set to "ok".

AC-002: Given the password-reset service is running, when a client sends GET /api/health, then the HTTP response status code is 200.

AC-003: Given the password-reset service is running, when an unauthenticated client sends GET /api/health, then the response is returned successfully (health endpoint does not require authentication).
