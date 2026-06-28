# Release Note — Notes API Refactor

| Field | Value |
|-------|-------|
| Version | 1.0.1 (internal refactor, no user-facing change) |
| Type | Refactor (no behavior change) |
| Workflow | Refactor Workflow (7 steps) |
| Date | 2026-06-28 |

**Changes:**
- NEW: `src/utils/validation.ts` — reusable validation utility
- MODIFIED: `src/routes/notes.ts` — uses validation utility
- MODIFIED: `src/index.ts` — added centralized error handler

**Migration:** None. Drop-in replacement.
