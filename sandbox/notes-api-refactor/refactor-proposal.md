# Refactor Proposal — Notes API

## What

Extract inline request validation into a reusable utility function and add centralized error handling middleware.

## Why

1. Validation logic is currently inline in `routes/notes.ts`, duplicated across handlers and coupled to route structure.
2. Missing error handler causes Express to return HTML for malformed JSON requests — an information disclosure risk.

## Current Structure

- `routes/notes.ts` — inline title validation in POST handler, inline error responses
- `index.ts` — no error handling middleware

## Target Structure

- `src/utils/validation.ts` (NEW) — reusable `validateCreateNote()` returning typed errors
- `routes/notes.ts` — use validation utility, keep route logic clean
- `index.ts` — add centralized error handler for JSON parse errors

## Success Criteria

- All 9 existing tests pass (no behavior change)
- Malformed JSON request returns `{ "error": "..." }` instead of HTML
- Validation utility is reusable and typed

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|:---:|:---:|-----------|
| New validation behavior differs from old | Low | Medium | Compare outputs before/after |
| Error handler incorrectly catches non-JSON errors | Low | Low | Only handle `entity.parse.failed` type |

## Architecture Approval ✅

**Architect:** Approved. Refactor is minimal, well-scoped, and preserves all external behavior. No new dependencies introduced.
