# Release Note — v0.5.0 Sprint 5 Validation

## Bug Fix: ConsoleEmailService Structured Logging

| Field | Value |
|-------|-------|
| Bug Reference | console-log-fix (SEC-002, deferred from v0.4.0) |
| Fix Task | TASK-CLF-001 |
| Workflow | Bug Fix Workflow (v0.5.0) |
| Release Type | Patch (validation project) |
| Date | 2026-06-28 |
| Status | Released |

## Changes

### Added

- `sandbox/password-reset/backend/src/logger.ts` — Structured logger with JSON format, levels, correlationId support (Logging Mandate L1 compliant)
- `sandbox/password-reset/backend/tests/logger.test.ts` — 5 unit tests covering all Acceptance Criteria

### Changed

- `sandbox/password-reset/backend/src/email-service.ts` — ConsoleEmailService now uses structured Logger instead of console.log()

### Fixed

- SEC-002: console.log in ConsoleEmailService — replaced with structured logger

## Validation Evidence

- Bug Fix Workflow: ✅ Complete (9 steps)
- Task Contract v0.5.0: ✅ Used (14 sections)
- Structured Logging Checklist: ✅ Verified
- Cross-Feature Security Check: ✅ Completed
- Tests: 20/20 pass

## Migration

No migration required. ConsoleEmailService is a development-only implementation.
