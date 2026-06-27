# Release Note — Password Reset

---

## 1. Release Metadata

| Field | Value |
|-------|-------|
| Version | 1.0.0 |
| Date | 2026-06-28 |
| Type | Minor — new feature |
| Author | Documentation Engineer (AES Role) |
| Status | Released |

---

## 2. Release Summary

Password Reset enables users who have forgotten their password to securely recover access via a time-limited, one-time-use reset token sent to their email. This feature extends the existing login-feature with three new API endpoints and five backend modules.

---

## 3. Changes

### Added

- `POST /api/auth/reset-request` — Request password reset (enumeration-resistant)
- `GET /api/auth/reset-verify` — Verify reset token validity
- `POST /api/auth/reset-confirm` — Set new password using valid token
- TokenStore: In-memory token storage with 60-min expiry and single-use enforcement
- TokenService: 128-bit random token generation, verification, and invalidation
- EmailService: Abstract interface + ConsoleEmailService for development
- UserRepository.updatePassword(): Extension to existing user repository

### Changed

- None (additive feature only)

---

## 4. Migration Notes

No migration required. Drop-in addition to the existing backend.

To integrate with the login-feature:
1. Add the new modules to `backend/src/`
2. Register `resetRoutes` in `app.ts`
3. Add `updatePassword` method to UserRepository
4. Replace `ConsoleEmailService` with a real email service before production

---

## 5. Known Issues

| ID | Description | Severity | Status |
|----|-------------|:---:|--------|
| DEF-001 | Old tokens not invalidated on new reset request | Minor | Deferred |
| SEC-001 | No rate limiting on reset-request endpoint | Medium | Deferred |

---

## 6. Validation Summary

| Gate | Result |
|------|--------|
| PM Self Review (Gate 1) | ✅ Passed |
| PRD Acceptance (Gate 2) | ✅ Passed |
| Code Review (Gate 3) | ✅ Approved (0 Critical, 0 Major, 1 Minor) |
| Security Review (Gate 4) | ✅ Approved (0 Critical, 0 High, 1 Medium deferred) |
| Testing (Gate 5) | ✅ Go with Conditions (10/10 ACs pass) |
| Final Audit (Gate 6) | ✅ Passed |

---

## 7. Artifacts Index

| Document | Location |
|----------|----------|
| Requirement | sandbox/password-reset/requirement.md |
| PRD | sandbox/password-reset/prd.md |
| Architecture | sandbox/password-reset/architecture.md |
| Task Breakdown | sandbox/password-reset/task.md |
| Review Report | sandbox/password-reset/review-report.md |
| Security Review | sandbox/password-reset/security-review-report.md |
| Test Report | sandbox/password-reset/test-report.md |
| Release Note | sandbox/password-reset/release-note.md |

---

## Final Audit Checklist

- [x] PRD is complete and approved (PM Self Review + Architect Acceptance)
- [x] Architecture Document is complete and complies with contract
- [x] All Tasks have been implemented and reviewed
- [x] Review Report is complete (no unresolved Critical/Major findings)
- [x] Security Review Report is complete (no unresolved Critical/High findings)
- [x] Test Report is complete (all ACs verified, no Blocker/Critical defects)
- [x] VERSION file is updated (N/A — feature release, not AES release)
- [x] CHANGELOG is updated (N/A — feature release)
- [x] Migration notes are written
- [x] Git tag is created (N/A — feature release within validation)

**Release:** ✅ Go
