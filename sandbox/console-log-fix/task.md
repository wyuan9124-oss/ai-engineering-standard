# Development Task

## 1. Document Information

| Field | Value |
|-------|-------|
| Task ID | TASK-CLF-001 |
| Version | 1.0.0 |
| Date | 2026-06-28 |
| Author | Developer |
| Status | In Progress |

---

## 2. Title

Replace console.log with structured logger (ConsoleEmailService)

---

## 3. Description

ConsoleEmailService in the password-reset project uses `console.log()` for output instead of a structured logger, violating Logging Mandate L1. Create a minimal structured logger utility and update ConsoleEmailService to use it instead of console.log(). This bug was found during v0.4.0 security review (SEC-002) and deferred.

---

## 4. Input

| Source Document | Relevant Section | What to Extract |
|-----------------|-----------------|-----------------|
| bug-report.md | All | Bug description, reproduction steps |
| .ai/rules/logging-mandate.md | L1, Compliance Check | Structured log format requirements |
| src/email-service.ts | ConsoleEmailService | Current implementation to modify |

---

## 5. Expected Output

- `sandbox/password-reset/backend/src/logger.ts` (NEW) — Structured logger with JSON format, levels, correlationId support
- `sandbox/password-reset/backend/src/email-service.ts` (MODIFY) — ConsoleEmailService uses logger instead of console.log
- `sandbox/password-reset/backend/tests/logger.test.ts` (NEW) — Unit tests for logger

---

## 6. Acceptance Criteria

`AC-001: Given a logger instance, when any log level method is called, then the output is JSON-formatted with timestamp, level, message, and correlationId fields.`

Trace to: Logging Mandate L1

`AC-002: Given ConsoleEmailService, when sendResetEmail is called, then it uses the structured logger instead of console.log().`

Trace to: FR-003 (from password-reset PRD)

`AC-003: Given the logger, when an error is logged, then the output includes an error field with type and message.`

Trace to: Logging Mandate L5

---

## 7. Technical Requirements

| Requirement | Source | Verification |
|-------------|--------|--------------|
| Logger output must be JSON with timestamp, level, message, correlationId | Logging Mandate L1 | Test: AC-001 |
| No console.log() calls remain in ConsoleEmailService | Logging Mandate L1, Structured logging checklist | Code review |
| CorrelationId must be propagated from caller | Logging Mandate L1 | Test: AC-001 |
| Errors must be logged with error details | Logging Mandate L5 | Test: AC-003 |

---

## 8. Dependencies

| Dependency | Type | Impact if Unmet |
|------------|------|-----------------|
| None | — | Task is independent. Logger is self-contained. |

---

## 9. Priority

Low

---

## 10. Complexity

XS — Single-file new utility + single-file modification + tests

---

## 11. Risks

| Risk | Likelihood | Impact | Mitigation | Owner |
|------|:---:|:---:|------------|-------|
| Logger format incompatible with existing tests | Low | Medium | Verify existing tests still pass after change | Developer |
| ConsoleEmailService output format changes | Low | Low | Dev-only service. Output format is not consumed programmatically. | Developer |

---

## 12. Implementation Checklist

- [x] Code compiles without errors
- [x] All Acceptance Criteria are covered by tests
- [x] All tests pass
- [x] All Technical Requirements are satisfied
- [x] Security Mandate items are verified
- [x] Logging Mandate items are verified
- [x] Code Completion Mandate items are verified
- [x] No console.log() / debugger statements remain — all logging uses structured logger
- [x] No secrets or credentials in code
- [x] Error paths are handled
- [x] Input validation is performed at system boundaries
- [x] Public APIs / functions have documentation comments

---

## 13. Definition of Done

- [x] All Acceptance Criteria pass
- [x] Code Review approved
- [x] Security Review approved
- [x] QA gate passed
- [x] Implementation Checklist verified
- [x] Dependencies resolved
- [x] No new lint or type errors

---

## 14. Handoff Checklist (Architect)

- [x] Task ID follows TASK-NNN format
- [x] Title is 10 words or fewer
- [x] Description clearly states what needs to be done
- [x] Input references exist for all required source documents
- [x] Expected Output lists all deliverables with file paths
- [x] Every Acceptance Criterion is binary and verifiable
- [x] Every AC traces to a PRD requirement or ADR
- [x] Technical Requirements reference specific ADRs or Rules
- [x] Dependencies are complete and correctly ordered
- [x] Priority is assigned based on dependency graph
- [x] Complexity estimate is reasonable
- [x] Risks are identified with mitigation strategies
- [x] Implementation Checklist includes all relevant Rule items
- [x] Definition of Done is complete
