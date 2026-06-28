# Release Document — Notes API v1.0.0

## 1. Release Metadata

| Field | Value |
|-------|-------|
| Release Version | 1.0.0 |
| Release Date | 2026-06-28 |
| Release Type | Major (initial release) |
| Author Role | Documentation Engineer |
| Status | Released |

## 2. Release Summary

**What changed?** Initial release of the Notes API — a simple CRUD REST API for managing personal notes. Built with Node.js, TypeScript, and Express. Validated through the full AES Feature Workflow, including a refactor and a critical hotfix.

**Who is affected?** API consumers. The API provides create, list, get, update, and delete operations for notes via REST endpoints.

**Why was this released now?** Third complete AES validation project. Part of the v0.7.0 Sprint 4 deliverable and the v1.0.0 readiness criteria (3+ complete projects).

## 3. Changes

### Added
- POST /api/notes — Create a new note (with title validation)
- GET /api/notes — List all notes
- GET /api/notes/:id — Get a single note by ID
- PUT /api/notes/:id — Update a note's title and/or content
- DELETE /api/notes/:id — Delete a note
- Input validation utility (src/utils/validation.ts)
- Centralized JSON error handler
- Body validation guard (prevents null body crash)
- 9 unit tests covering all acceptance criteria

### Changed
- (Initial release — no previous version)

### Fixed
- PUT with null body no longer crashes the server (BUG-001, Critical severity)

## 4. Migration Notes

No migration required. Initial release — no previous version to upgrade from.

## 5. Validation Evidence

| Artifact | Result | Location |
|----------|:------:|----------|
| Feature Workflow (10 steps) | ✅ Complete | sandbox/notes-api/validation-report.md |
| Refactor Workflow (7 steps) | ✅ Complete | sandbox/notes-api-refactor/validation-report.md |
| Hotfix Workflow (7 steps) | ✅ Complete | sandbox/notes-api-refactor/hotfix/ |
| Unit Tests | ✅ 9/9 pass | sandbox/notes-api/backend/tests/notes.test.ts |
| Code Review | ✅ Approved (1 Suggestion) | sandbox/notes-api-refactor/review-report.md |
| Security Review | ✅ Approved | sandbox/notes-api-refactor/hotfix/review-report.md |

## 6. Rollback Plan

| Step | Action | Duration |
|:----:|--------|:--------:|
| 1 | Revert to previous commit: `git revert HEAD` | < 1 minute |
| 2 | Verify tests pass on reverted version | < 1 minute |
| 3 | Notify API consumers of rollback | < 5 minutes |

Data implication: In-memory storage — no data to migrate. Rollback is safe.

Authorized to trigger rollback: Architect.

## 7. Approval

| Role | Name | Date | Scope |
|------|------|------|-------|
| Documentation Engineer | AES Agent | 2026-06-28 | Release process verified |
| Architect | AES Agent | 2026-06-28 | All gates passed |

## 8. Release Checklist

- [x] All changes are documented
- [x] Migration notes are written (N/A — initial release)
- [x] Validation evidence is attached
- [x] Rollback plan is documented
- [x] Approvals are recorded
- [x] Git tag created (notes-api-v1.0.0)
- [x] Stakeholders notified (via this document)
