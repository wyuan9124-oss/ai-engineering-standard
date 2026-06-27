# Architecture Design

---

## 1. Document Information

| Field | Value |
|-------|-------|
| Version | 1.0.0 |
| Date | 2026-06-28 |
| Author | Architect |
| Status | Approved |
| PRD Reference | sandbox/password-reset/prd.md |

---

## 2. Overview

Password Reset is a three-step flow: (1) user requests reset via email, (2) system sends a one-time token link, (3) user sets a new password. The architecture extends the existing login-feature backend with three new modules: TokenService (generate/verify/invalidate reset tokens), EmailService (abstraction over email delivery), and ResetRoutes (HTTP endpoints). Security is by design: 128-bit random tokens, constant-time responses against enumeration, one-time-use enforcement, and 60-minute expiry.

---

## 3. Goals

| # | Goal | Source (PRD Section) | Priority |
|---|------|----------------------|:---:|
| 1 | Enable self-service password recovery via email | §3 Business Goal | P0 |
| 2 | Prevent user enumeration at every step | §7 BR-004 | P0 |
| 3 | Tokens must be single-use with 60-min expiry | §7 BR-001, BR-002 | P0 |
| 4 | Integrate with existing UserRepository and PasswordHasher | §12 Dependencies | P0 |
| 5 | Email delivery must be abstracted behind an interface | Architecture decision | P1 |

---

## 4. Constraints

| # | Constraint | Type | Impact |
|---|------------|------|--------|
| 1 | Must integrate with existing TypeScript backend (Node.js) | Technical | Language, module system, and test framework are fixed |
| 2 | No database migration infrastructure exists | Technical | Token storage uses in-memory store; can be upgraded to DB later |
| 3 | Email service not yet selected | Resource | Email sending is abstracted behind an interface; console implementation for dev |
| 4 | Must reuse existing bcrypt hashing from login-feature | Technical | Password update uses the same password-hasher module |

---

## 5. System Design

### 5.1 Component Diagram

```
[POST /api/auth/reset-request]
         │
         ▼
   ResetRoutes
         │
    ┌────┴────┐
    ▼         ▼
TokenService  EmailService (interface)
    │              │
    │         ConsoleEmailService (dev)
    │         SmtpEmailService (future)
    │
    ▼
TokenStore (in-memory Map)
         │
         ▼
[GET /api/auth/reset-verify?token=xxx]
         │
         ▼
   ResetRoutes → TokenService → TokenStore
         │
         ▼
[POST /api/auth/reset-confirm]
         │
         ▼
   ResetRoutes
         │
    ┌────┴────┐
    ▼         ▼
TokenService  UserRepository
    │              │
    │         password-hasher (hash new password)
    │              │
    │         UserRepository.updatePassword()
    ▼
TokenStore.invalidate()
```

### 5.2 Component Descriptions

| Component | Responsibility | Public API | Dependencies | Technology |
|-----------|---------------|------------|--------------|------------|
| ResetRoutes | HTTP route handlers for reset endpoints | `POST /api/auth/reset-request`, `GET /api/auth/reset-verify`, `POST /api/auth/reset-confirm` | TokenService, EmailService | Express |
| TokenService | Generate, verify, invalidate reset tokens | `generateToken(email)`, `verifyToken(token)`, `invalidateToken(token)` | TokenStore | crypto.randomBytes |
| TokenStore | Store and retrieve token data | `save(token, data)`, `get(token)`, `delete(token)` | None | In-memory Map |
| EmailService | Abstract email delivery | `sendResetEmail(email, token)` | None | Interface |
| ConsoleEmailService | Log reset links to console (dev) | `sendResetEmail(email, token)` | None | console.log |
| UserRepository | Extend existing repo with update | `updatePassword(userId, newHash)` | Database | Existing module |

### 5.3 Design Rationale

| Decision | Alternatives Considered | Chosen Because | Trade-offs |
|----------|------------------------|----------------|------------|
| In-memory token store | Database table | No DB migration infra exists; tokens are short-lived (60 min); restart invalidates all tokens (safe default) | Tokens lost on restart; acceptable for now |
| Email interface with console impl | Direct SMTP integration | Email provider not yet selected; console implementation enables development and testing without external dependency | Production needs real implementation |
| 128-bit random tokens (32 hex chars) | JWT, shorter tokens | No library dependency; sufficient entropy for security; simple to implement | Slightly longer URLs |
| Separate TokenService | Combined in ResetRoutes | Testability — TokenService can be unit tested without HTTP | One more file |

---

## 6. Data Design

### 6.1 Data Model

| Entity | Attributes | Relationships |
|--------|------------|---------------|
| TokenData | token (string), email (string), createdAt (epoch ms), used (boolean) | Belongs to one user email |

### 6.2 Data Flow

```
Reset Request:
[User Input: email] → [validate email format] → [TokenService.generateToken]
→ [TokenStore.save] → [EmailService.send] → [Response: "If registered, email sent"]

Reset Verify:
[Query Param: token] → [TokenService.verifyToken]
→ [TokenStore.get → check expiry, check not used]
→ [Response: 200 OK or error]

Reset Confirm:
[Body: token + newPassword] → [TokenService.verifyToken] → [validate password strength]
→ [UserRepository.findByEmail] → [PasswordHasher.hashPassword]
→ [UserRepository.updatePassword] → [TokenStore.delete]
→ [Response: success]
```

### 6.3 Data Storage

| Decision | Rationale |
|----------|-----------|
| Storage technology | In-memory Map<string, TokenData> |
| Retention policy | Auto-expiry at 60 min. Cleanup on verification or expiry check. |
| Backup strategy | Not applicable — tokens are ephemeral; loss on restart is safe |

---

## 7. API Design

| Method | Path | Purpose | Input | Output | Errors | Auth |
|--------|------|---------|-------|--------|--------|:---:|
| POST | /api/auth/reset-request | Request password reset | `{ email: string }` | `{ message: string }` | 400 (invalid email format) | No |
| GET | /api/auth/reset-verify | Verify reset token | `?token=string` | `{ valid: true }` or error | 400 (missing/invalid/expired/used token) | No |
| POST | /api/auth/reset-confirm | Set new password | `{ token: string, password: string }` | `{ message: string }` | 400 (invalid token/password) | No |

All responses for reset-request return identical structure regardless of whether the email is registered (enumeration prevention).

---

## 8. Non-Functional Design

| NFR (from PRD) | PRD Target | Architecture Approach |
|----------------|------------|----------------------|
| NFR-P001: Email latency < 5s | < 5 seconds | ConsoleEmailService returns instantly; real impl uses async send |
| NFR-P002: Token verify < 200ms | < 200ms | In-memory Map lookup is O(1), sub-millisecond |
| NFR-S001: Token entropy ≥ 128 bits | 128 bits | crypto.randomBytes(16).toString('hex') — 128 bits, 32 hex chars |
| NFR-S002: Token lifetime 60 min | 60 minutes | createdAt + 60min check in verifyToken |
| NFR-S003: Single use | One-time | `used: boolean` flag; set to true on successful verification |
| NFR-S005: Enumeration resistance | Identical response | Same HTTP status, same response body, same timing for all emails |

---

## 9. Security Design

| Concern | Approach |
|----------|----------|
| Authentication | Not required — reset endpoints are public by design |
| Authorization | Token possession is the authorization; no additional authz needed |
| Data Protection | Tokens: 128-bit random, hex-encoded. Passwords: bcrypt hashed (reuse existing hasher). |
| Input Validation | Email format validated. Password strength enforced (8+ chars, letter + digit). Token length validated (32 hex chars). |
| Threat Model | Defending against: (1) enumeration — constant-time responses, (2) token brute-force — 128-bit entropy, (3) token replay — single-use flag, (4) token expiry bypass — server-side timestamp check |

---

## 10. Module Breakdown

| # | Module | Responsibility | Complexity | Dependencies | Order |
|---|--------|---------------|:---:|------------|:---:|
| 1 | TokenStore | In-memory token CRUD with expiry check | S | None | 1 |
| 2 | TokenService | Token generation, verification, invalidation | S | TokenStore, crypto | 2 |
| 3 | EmailService | Interface + ConsoleEmailService | S | None | 3 |
| 4 | ResetRoutes | HTTP route handlers | M | TokenService, EmailService | 4 |
| 5 | UserRepository (extend) | Add updatePassword method | S | Existing module | 2 |

---

## 11. Technical Risks

| # | Risk | Likelihood | Impact | Mitigation | Fallback |
|---|------|:---:|:---:|------------|----------|
| 1 | In-memory tokens lost on restart | Medium | Low — users retry reset | Document limitation; migrate to DB store in future | Users request new reset |
| 2 | Console email not suitable for production | High | Medium — no real email delivery | EmailService interface allows drop-in replacement | Deploy with real SMTP impl |
| 3 | No rate limiting on reset-request | Medium | Medium — abuse potential | Note as deferred enhancement; existing rate-limiter module from login-feature can be applied | Add rate limiter middleware |

---

## 12. Technical Dependencies

| # | Dependency | Version | Why Needed | If Unavailable | License |
|---|------------|---------|------------|----------------|---------|
| 1 | Existing UserRepository | — | Lookup user by email | Cannot verify user registration | Project code |
| 2 | Existing PasswordHasher | — | Hash new password | Cannot securely store passwords | Project code |
| 3 | crypto (Node.js built-in) | — | Generate random tokens | Fallback unavailable — Node.js always has crypto | MIT (Node.js) |
| 4 | bcryptjs (existing dep) | ^2.4.3 | Hash passwords | Cannot securely store passwords | MIT |

---

## 13. Assumptions

| # | Assumption | Reason | If Wrong | Validated By |
|---|------------|--------|----------|--------------|
| 1 | Users have access to their registered email | Basis of email-based reset | Users without email access cannot reset | PM (ASM-001) |
| 2 | Existing UserRepository can be extended with updatePassword | Code review of login-feature shows column-based updates | Need to refactor UserRepository more extensively | Developer |
| 3 | Token generated from crypto.randomBytes is sufficient entropy | Node.js crypto is CSPRNG-backed | Token entropy reduced — still > 64 bits, acceptable | Security Engineer |

---

## 14. Open Technical Questions

| # | Question | Why Matters | Who Can Answer | Deadline |
|---|----------|-------------|----------------|----------|
| 1 | Should we invalidate existing sessions on password reset? | Security — prevents session hijacking after password change | Security Engineer | Before Step 6 |

---

## Quality Gate Checklist

**Architect Self Review:**

- [x] Every required section is complete
- [x] Every design decision has documented rationale (see §5.3)
- [x] No implementation code is present (this is design, not code)

**PRD Traceability:**

- [x] Every functional requirement (FR-001 through FR-008) traces to at least one component
  - FR-001/002 → ResetRoutes + TokenService + EmailService
  - FR-003/004/005 → ResetRoutes + TokenService
  - FR-006/007 → ResetRoutes + TokenService + UserRepository + PasswordHasher
  - FR-008 → TokenService (expiry check)
- [x] Every NFR traces to the Non-Functional Design section (§8)
- [x] No requirement from the PRD is unaddressed
