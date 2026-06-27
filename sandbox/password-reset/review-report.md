# Review Report

---

## 1. Review Metadata

| Field | Value |
|-------|-------|
| Review ID | REV-PR-001 |
| Reviewer | Reviewer (AES Role) |
| Date | 2026-06-28 |
| Feature | Password Reset |
| Status | Completed |

---

## 2. Scope

**Reviewed:**
- `backend/src/token-store.ts` (TASK-PR01)
- `backend/src/token-service.ts` (TASK-PR02)
- `backend/src/email-service.ts` (TASK-PR03)
- `backend/src/user-repository-extension.ts` (TASK-PR04)
- `backend/src/reset-routes.ts` (TASK-PR05)
- `backend/tests/token-store.test.ts`
- `backend/tests/token-service.test.ts`

**Not Reviewed:**
- Integration tests (not yet written — noted for QA)

---

## 3. Findings

### REV-001: TokenStore uses Map — no concurrency concerns in single-threaded Node.js

| Field | Value |
|-------|-------|
| **Severity** | Suggestion |
| **Category** | Architecture Conformance |
| **Location** | token-store.ts:L37 (`private store = new Map<>()`) |
| **Description** | In-memory Map is correct for single-threaded Node.js. If this ever moves to a multi-process architecture (e.g., cluster mode), token state would not be shared across workers. |
| **Impact** | Token verification would fail if the reset-verify request hits a different worker than reset-request. |
| **Recommendation** | Document this limitation explicitly. For production with multiple workers, migrate to a shared store (Redis, database). Not a concern for current architecture. |

---

### REV-002: ResetRoutes correctly handles orphaned tokens

| Field | Value |
|-------|-------|
| **Severity** | Suggestion |
| **Category** | Correctness |
| **Location** | reset-routes.ts:L134-L142 (reset-confirm: user lookup after token verify) |
| **Description** | When a reset request is made for an unregistered email (enumeration prevention generates a token anyway), the reset-confirm flow correctly detects the orphaned token and invalidates it. Good defensive programming. |
| **Impact** | None — correct behavior. |
| **Recommendation** | No change needed. This is documented as a positive finding. |

---

### REV-003: Missing correlationId propagation in email-service

| Field | Value |
|-------|-------|
| **Severity** | Minor |
| **Category** | Maintainability |
| **Location** | email-service.ts:L43-L52 (ConsoleEmailService.sendResetEmail) |
| **Description** | The EmailService interface does not accept a correlationId parameter. This prevents trace correlation between the route handler and the email send operation in structured logging. |
| **Impact** | In production, debugging email delivery issues would be harder without correlation between the request log and the email log. |
| **Recommendation** | Add optional `correlationId?: string` to the EmailService interface and ConsoleEmailService implementation. Low priority for now — ConsoleEmailService logs synchronously so correlation is implicit. |

---

### REV-004: Password validation error message is specific

| Field | Value |
|-------|-------|
| **Severity** | Suggestion |
| **Category** | Security |
| **Location** | reset-routes.ts:L109-L111 |
| **Description** | The password validation error tells the attacker the exact password policy ("at least 8 characters with at least one letter and one digit"). While this is user-friendly, it also informs attackers of the minimum viable attack password. |
| **Impact** | Low — password policies are usually public knowledge, and the policy is reasonable. |
| **Recommendation** | Accept as-is. This is standard UX practice. The policy itself is strong enough that knowing it doesn't meaningfully help an attacker. |

---

## 4. Summary

| Severity | Count |
|----------|:---:|
| Critical | 0 |
| Major | 0 |
| Minor | 1 |
| Suggestion | 3 |

**Overall Assessment:** ✅ Approve

**Re-review Required:** No

All acceptance criteria are addressed. No Critical or Major findings. Minor finding REV-003 (correlationId propagation) is a maintainability improvement that should be addressed but does not block this feature.

---

## 5. Reviewer Notes

**Positive Observations:**

1. **Enumeration prevention is correctly implemented.** Both reset-request and reset-confirm correctly use the "same response, same timing" pattern. The orphaned token approach is clean.

2. **Token lifecycle is solid.** generate → save → verify (mark used) → invalidate on success. The "don't invalidate on DB failure" decision in reset-confirm is the correct call for UX.

3. **Security Mandate compliance is visible.** Parameterized queries (S7), input validation at boundary (S1), no secrets in code (S3), no password logging (L4). The code comments explicitly reference the mandate sections.

4. **Test quality is good.** TokenStore tests cover the core acceptance criteria (save/retrieve, expiry, single-use, non-existent). TokenService tests verify the 32-char hex format and the verify/invalidate flow.

**Suggestions for Future:**

- Consider extracting the email validation regex and password strength check into a shared validation module (Rule of Three — these patterns repeat across login and reset features).
- Consider adding rate limiting on reset-request (reuse the existing rate-limiter from login-feature). This is noted as a Technical Risk in the Architecture Document.
