# Development Task — Notes API Refactor

## 1. Document Information
| Field | Value |
|-------|-------|
| Task ID | TASK-REFACTOR-001 |
| Version | 1.0.0 |
| Date | 2026-06-28 |
| Author | Architect |
| Status | Done |

## 2. Title
Extract validation + add error handler

## 3. Description
Extract inline title validation from routes/notes.ts into a reusable utility function. Add centralized error handler middleware to index.ts for JSON parse errors. No behavior changes.

## 4. Input
- sandbox/notes-api/backend/src/routes/notes.ts — current inline validation
- sandbox/notes-api/backend/src/index.ts — missing error handler

## 5. Expected Output
- src/utils/validation.ts (NEW) — validateCreateNote() with typed errors
- src/routes/notes.ts (MODIFIED) — use validation utility
- src/index.ts (MODIFIED) — add error handler middleware

## 6. Acceptance Criteria
AC-001: POST /api/notes without title returns 400 with JSON error (same as before).
AC-002: POST /api/notes with valid body creates note at 201 (same as before).
AC-003: Malformed JSON body returns 400 with JSON error (NEW behavior).
AC-004: All 9 existing tests continue to pass.

## 7-14. (Standard sections — see Task Contract v0.5.0)
All standard sections apply. No risks. Complexity: XS.
