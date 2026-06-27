# Development Tasks — User Login

| Field | Value |
|-------|-------|
| **Document ID** | TASK-001 |
| **Feature** | User Login (Email & Password) |
| **Author** | Architect |
| **Status** | Draft |
| **Version** | 0.1.0 |
| **Created** | 2026-06-27 |
| **Input PRD** | PRD-001 |
| **Input Architecture** | ARCH-001 |

---

## Dependency Graph

```
TASK-001 (DB + Seed) ────┬──► TASK-004 (UserRepository) ──┐
                          │                                 │
TASK-002 (Config) ────────┤                                 ├──► TASK-006 (AuthService) ──┐
                          │                                 │                             │
TASK-003 (PasswordHasher)─┼─────────────────────────────────┘                             │
                          │                                                               │
                          └──► TASK-005 (SessionStore) ──► TASK-007 (SessionManager) ─────┤
                                                                                          │
                                                                                          ▼
                                                                          TASK-008 (Auth API: Login + Logout + Session)
                                                                          TASK-009 (SessionGate Middleware)
                                                                                          │
                                                                          ┌───────────────┘
                                                                          ▼
                                                                  TASK-010 (LoginPage UI)
                                                                  TASK-011 (AuthGuard + Routing)
                                                                          │
                                                                          ▼
                                                                  TASK-012 (Integration + Hardening)
```

**Parallelism:** TASK-001, TASK-002, TASK-003 can start concurrently. TASK-004 and TASK-005 can proceed in parallel once TASK-001 completes. TASK-006 and TASK-007 can proceed in parallel once their upstream dependencies are met. TASK-008 and TASK-009 can proceed in parallel. TASK-010 and TASK-011 can proceed in parallel once TASK-008 is done.

---

## TASK-001 — Database Schema & Seed Data

| Field | Value |
|-------|-------|
| **Task ID** | TASK-001 |
| **Priority** | High (Blocking — unblocks TASK-004, TASK-005) |
| **Complexity** | M |

### Description

Create the `users` database migration and a seed-data script that provisions test accounts. This is the first blocking prerequisite — no other task that touches user data can proceed without it.

### Input

- PRD §8 (Dependencies D1)
- ARCH §11 (Database Schema), §6 (TR6)

### Expected Output

1. A database migration that creates the `users` table with columns: `id` (UUID/ULID, PK), `email` (VARCHAR 255, UNIQUE, INDEXED), `password_hash` (VARCHAR 255, NOT NULL), `created_at`, `updated_at`.
2. A unique index on `LOWER(email)` (or on `email` if normalization is done in application code).
3. A seed-data script that inserts two test accounts:
   - `admin@test.local` / `Test@1234`
   - `user@test.local` / `Test@1234`
4. The seed script hashes passwords at runtime using the same hashing module as production (imports from TASK-003 once available; uses a placeholder hash until then).
5. An idempotent migration (safe to run multiple times; uses `IF NOT EXISTS`).

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-001-1 | Email column has a UNIQUE constraint. | ARCH §11.1 |
| TR-001-2 | `id` uses UUID/ULID — NOT auto-increment integer. | ARCH §11.1 (avoids user enumeration) |
| TR-001-3 | Migration is reversible (has a `down` / rollback script). | Best practice |
| TR-001-4 | Seed script is idempotent (does not fail if accounts already exist). | Dev/DX requirement |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-001-1 | Migration runs successfully against a fresh database. |
| AC-001-2 | Migration is idempotent (running it twice does not error). |
| AC-001-3 | Seed script creates exactly two test accounts. |
| AC-001-4 | `SELECT * FROM users WHERE LOWER(email) = 'admin@test.local'` returns exactly one row. |
| AC-001-5 | `password_hash` column contains a bcrypt-compatible hash (60 chars, starts with `$2b$` or `$2a$`). |

### Dependencies

- None (foundation task).

---

## TASK-002 — Configuration System

| Field | Value |
|-------|-------|
| **Task ID** | TASK-002 |
| **Priority** | High (Blocking — required by all server-side tasks) |
| **Complexity** | S |

### Description

Implement the configuration loader that reads and validates all externalized settings. Every other module reads its configuration through this system — no hardcoded values anywhere.

### Input

- ARCH §12 (Configuration Schema)

### Expected Output

1. A configuration module that reads from environment variables (with a `.env` file fallback for development).
2. Validates that all required keys are present and have correct types on startup.
3. Exports typed configuration values (not raw strings).
4. Fails fast on startup if required config is missing or invalid.
5. A `.env.example` file documenting all available keys with defaults.

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-002-1 | Must support all keys defined in ARCH §12. | ARCH §12 |
| TR-002-2 | Missing required keys cause immediate startup failure with a descriptive message. | Fail-fast principle |
| TR-002-3 | All values are accessed through typed accessors (e.g., `config.session.idleTimeoutMinutes` returns a number, not a string). | Type safety |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-002-1 | All 9 configuration keys from ARCH §12 are loadable. |
| AC-002-2 | Missing `BCRYPT_COST_FACTOR` causes startup to fail with a message containing the missing key name. |
| AC-002-3 | `SESSION_IDLE_TIMEOUT_MINUTES=abc` causes startup to fail (type mismatch). |
| AC-002-4 | `.env.example` exists and lists every config key with its default value. |
| AC-002-5 | No other module reads `process.env` or equivalent directly — all go through the config module. |

### Dependencies

- None (foundation task).

---

## TASK-003 — PasswordHasher

| Field | Value |
|-------|-------|
| **Task ID** | TASK-003 |
| **Priority** | High |
| **Complexity** | S |

### Description

Implement the password hashing utility. This module provides two functions: `hash(plaintext)` and `verify(plaintext, hash)`. The `verify` function MUST use a timing-safe (constant-time) comparison — this is a security requirement, not optional.

### Input

- PRD AC-10, §9 Security
- ARCH §4.2 (PasswordHasher module), §5.2 (Security), §9 (TR1)

### Expected Output

1. A `PasswordHasher` module exposing `hash(plaintext: string): Promise<string>` and `verify(plaintext: string, hash: string): Promise<boolean>`.
2. Uses bcrypt with cost factor from configuration (default 12).
3. The `verify` function uses the library's built-in constant-time comparison — NOT manual string comparison with `==` or `===`.
4. Unit tests covering: hash produces 60-char output, verify returns true for matching password, verify returns false for non-matching password.

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-003-1 | Hashing algorithm: bcrypt (cost factor ≥ 12) or argon2id. bcrypt preferred for broader ecosystem support. | ARCH §5.2 |
| TR-003-2 | `verify()` uses constant-time comparison. No early-exit on first differing byte. | ARCH §5.2 (TR1 mitigation) |
| TR-003-3 | Cost factor is read from configuration, not hardcoded. | ARCH §12 |
| TR-003-4 | Module has zero framework dependencies — it is a pure utility. | ARCH §4.2 |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-003-1 | `hash("test")` returns a string of exactly 60 characters starting with `$2b$` or `$2a$`. |
| AC-003-2 | `verify("test", hash)` returns `true`. |
| AC-003-3 | `verify("wrong", hash)` returns `false`. |
| AC-003-4 | Calling `hash` twice with the same input produces different outputs (random salt). |
| AC-003-5 | Hashing takes ≥ 200ms at cost factor 12 (verifies cost factor is actually applied, not bypassed). |

### Dependencies

- TASK-002 (Configuration) — for `BCRYPT_COST_FACTOR`.

---

## TASK-004 — UserRepository

| Field | Value |
|-------|-------|
| **Task ID** | TASK-004 |
| **Priority** | High |
| **Complexity** | S |

### Description

Implement the user data-access layer. This is a read-only repository for the login flow: a single method `findByEmail(email)` that returns a user entity (with `id`, `email`, `passwordHash`) or `null`. Email lookup is case-insensitive.

### Input

- PRD US-01 (AC-05: case-insensitivity)
- ARCH §4.2 (UserRepository module), §6.2, §11.1

### Expected Output

1. A `UserRepository` module with `findByEmail(email: string): Promise<User | null>`.
2. Email is normalized (trimmed, lowercased) before database lookup.
3. Returns a `User` object with `{ id, email, passwordHash }` or `null`.
4. Unit tests with a test database (or in-memory store): user found by exact email, user found by differently-cased email, null for unknown email.

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-004-1 | Email lookup is case-insensitive: `User@Example.com` matches `user@example.com`. | PRD US-01, AC-05 |
| TR-004-2 | Email is trimmed of leading/trailing whitespace before lookup. | ARCH §5.2 (Input sanitization) |
| TR-004-3 | No write operations in this module (registration is out of scope). | PRD §4.2 |
| TR-004-4 | Depends on the `users` database table from TASK-001. | ARCH §11.1 |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-004-1 | `findByEmail("admin@test.local")` returns the seeded admin user. | 
| AC-004-2 | `findByEmail("Admin@Test.Local")` returns the same user (case-insensitive). |
| AC-004-3 | `findByEmail("  admin@test.local  ")` returns the same user (whitespace trimmed). |
| AC-004-4 | `findByEmail("unknown@test.local")` returns `null`. |
| AC-004-5 | Query uses the indexed email column (verify via `EXPLAIN` / query plan — index scan, not full table scan). |

### Dependencies

- TASK-001 (Database schema + seed data).

---

## TASK-005 — SessionStore

| Field | Value |
|-------|-------|
| **Task ID** | TASK-005 |
| **Priority** | High |
| **Complexity** | M |

### Description

Implement the session persistence layer. Provides a key-value store interface for session data with TTL-based expiry. Two implementations are needed: an in-memory store for development/single-instance, and a Redis-backed store for production.

### Input

- PRD US-05 (Session Persistence), D2 (Session management infrastructure)
- ARCH §4.2 (SessionStore module), §5.3 (Reliability), §5.4 (Scalability), §6.2

### Expected Output

1. A `SessionStore` interface: `set(token, data, ttlSeconds)`, `get(token) → data | null`, `delete(token)`.
2. **InMemorySessionStore**: uses a `Map` with `setTimeout`-based TTL expiry. For dev and single-instance use only.
3. **RedisSessionStore**: uses Redis with `SETEX` for TTL. For production.
4. Implementation selection based on configuration (e.g., `SESSION_STORE_TYPE=memory|redis`).
5. Unit tests: set and get, get after TTL expiry returns null, delete removes entry, get non-existent token returns null.

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-005-1 | `token` is the opaque session identifier from the cookie. | ARCH §6.2 |
| TR-005-2 | `data` stores the session payload (at minimum: `userId`, `createdAt`, `lastAccessedAt`). | ARCH §7.1 |
| TR-005-3 | Redis implementation uses `SETEX` (atomic set-with-expiry) — not separate `SET` + `EXPIRE` calls. | Race-condition safety |
| TR-005-4 | In-memory implementation cleans up expired entries lazily (on access) and eagerly (via `setTimeout`). | ARCH §5.3 |
| TR-005-5 | Redis connection failure must not crash the application; it should throw a typed error that the caller can handle. | ARCH §5.3 (fail closed) |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-005-1 | `set("tok1", {userId: "u1"}, 1)` → `get("tok1")` returns `{userId: "u1"}`. |
| AC-005-2 | `set("tok1", {userId: "u1"}, 1)` → wait 1.1 seconds → `get("tok1")` returns `null`. |
| AC-005-3 | `delete("tok1")` → `get("tok1")` returns `null`. |
| AC-005-4 | `get("nonexistent")` returns `null` (does not throw). |
| AC-005-5 | Both `InMemorySessionStore` and `RedisSessionStore` pass the same test suite against the `SessionStore` interface. |

### Dependencies

- TASK-002 (Configuration) — for `SESSION_STORE_TYPE` and Redis connection string.

---

## TASK-006 — AuthService

| Field | Value |
|-------|-------|
| **Task ID** | TASK-006 |
| **Priority** | High |
| **Complexity** | M |

### Description

Implement the core credential verification logic. This is the central business-rule module: given an email and password, look up the user, compare the password hash, and return a result. Critically, the module must NOT leak whether the email exists — the output for "user not found" and "wrong password" is identical, and the execution time must be constant regardless of outcome.

### Input

- PRD US-01, US-02, AC-01, AC-02, AC-05
- ARCH §4.2 (AuthService module), §5.2 (Security), §7.1, §7.2, §9 (TR1)

### Expected Output

1. An `AuthService` module with `verifyCredentials(email: string, password: string): Promise<AuthResult>`.
2. `AuthResult` is a discriminated union: `{ success: true, user: { id, email } }` OR `{ success: false, reason: "invalid_credentials" }` — exactly one failure variant, never "user_not_found" or "wrong_password".
3. When the user is not found, the service still runs a hash comparison against a dummy hash to maintain constant timing.
4. Unit tests covering all paths: valid credentials, wrong password, unknown email, case-variant email.

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-006-1 | Returns the same error for all credential failures. No distinction. | PRD US-02, AC-02 |
| TR-006-2 | Email is normalized (lowercase, trimmed) before passing to UserRepository. | ARCH §5.2 |
| TR-006-3 | When `UserRepository.findByEmail` returns `null`, the service runs `PasswordHasher.verify()` against a known dummy hash (e.g., a pre-computed bcrypt hash of a fixed string). This ensures constant execution time. | ARCH §9 (TR1 mitigation) |
| TR-006-4 | `AuthService` has zero knowledge of HTTP, cookies, or sessions — those belong to the controller and session manager. | ARCH §4.2 (separation of concerns) |
| TR-006-5 | Must be testable with mock `UserRepository` and `PasswordHasher` — no real database or bcrypt needed in unit tests. | ARCH §5.5 (Testing surface) |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-006-1 | `verifyCredentials("admin@test.local", "Test@1234")` returns `{ success: true, user: { id, email: "admin@test.local" } }`. |
| AC-006-2 | `verifyCredentials("admin@test.local", "wrong")` returns `{ success: false, reason: "invalid_credentials" }`. |
| AC-006-3 | `verifyCredentials("unknown@test.local", "anything")` returns `{ success: false, reason: "invalid_credentials" }`. |
| AC-006-4 | AC-006-2 and AC-006-3 return the EXACT same error object (structurally identical). |
| AC-006-5 | `verifyCredentials("ADMIN@TEST.LOCAL", "Test@1234")` succeeds (case-insensitive). |
| AC-006-6 | Execution time for "user not found" case is within 10% of "wrong password" case (timing-safe verification). |

### Dependencies

- TASK-003 (PasswordHasher)
- TASK-004 (UserRepository)

---

## TASK-007 — SessionManager

| Field | Value |
|-------|-------|
| **Task ID** | TASK-007 |
| **Priority** | High |
| **Complexity** | M |

### Description

Implement session lifecycle management: create a session on login, validate a session token on each authenticated request, destroy a session on logout or expiry. Manages idle and absolute timeout enforcement.

### Input

- PRD US-05 (Session Persistence), AC-07, AC-08
- ARCH §4.2 (SessionManager module), §5.3, §7.1, §7.3

### Expected Output

1. A `SessionManager` module with:
   - `create(userId: string): Promise<Session>` — generates a token, stores session data, returns session.
   - `validate(token: string): Promise<Session | null>` — returns session if valid and not expired, updates `lastAccessedAt`, returns `null` if invalid/expired.
   - `destroy(token: string): Promise<void>` — removes session from store.
2. Session token: ≥ 128 bits of entropy from a CSPRNG, base64url-encoded.
3. Idle timeout: if `now - lastAccessedAt > IDLE_TIMEOUT`, session is expired.
4. Absolute timeout: if `now - createdAt > ABSOLUTE_TIMEOUT`, session is expired.
5. Unit tests with mock SessionStore.

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-007-1 | Token generation uses a CSPRNG — not `Math.random()`. | ARCH §5.2 |
| TR-007-2 | `validate()` updates `lastAccessedAt` on each successful validation (for idle timeout tracking). | ARCH §7.3 |
| TR-007-3 | Expiry check order: absolute timeout first, then idle timeout. If absolute is exceeded, expire even if idle is within limits. | ARCH §12 |
| TR-007-4 | Session payload includes at minimum: `userId`, `createdAt`, `lastAccessedAt`. | ARCH §7.1 |
| TR-007-5 | `validate()` on an expired session returns `null` and cleans up the expired entry from the store. | ARCH §5.3 |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-007-1 | `create("user1")` returns a Session with a non-empty token string (≥ 22 chars, base64url). |
| AC-007-2 | `validate(token)` immediately after `create` returns the session. |
| AC-007-3 | `validate(token)` after `destroy(token)` returns `null`. |
| AC-007-4 | `validate(token)` for a non-existent token returns `null`. |
| AC-007-5 | Session with `lastAccessedAt` beyond idle timeout → `validate` returns `null`. |
| AC-007-6 | Session with `createdAt` beyond absolute timeout → `validate` returns `null` (even if idle is recent). |
| AC-007-7 | Two calls to `create("user1")` produce different tokens. |

### Dependencies

- TASK-002 (Configuration) — for timeout values.
- TASK-005 (SessionStore)

---

## TASK-008 — Auth API Endpoints

| Field | Value |
|-------|-------|
| **Task ID** | TASK-008 |
| **Priority** | High |
| **Complexity** | M |

### Description

Implement the REST API endpoints for authentication: login (in-scope), logout (Architect recommendation), and session check (Architect recommendation). Includes rate limiting on the login endpoint as a mitigation for the absence of account lockout.

### Input

- PRD US-01, US-02, US-03 (server-side validation), AC-01 through AC-04, AC-07, AC-09, AC-10
- ARCH §8 (API Design), §5.2 (Rate limiting), §4.2 (AuthController)

### Expected Output

1. **`POST /api/auth/login`** — accepts `{email, password}`, validates input server-side, delegates to AuthService, on success creates session via SessionManager and sets cookie, returns JSON response per ARCH §8.1.
2. **`POST /api/auth/logout`** — reads session cookie, destroys session, clears cookie. Idempotent.
3. **`GET /api/auth/session`** — reads session cookie, validates via SessionManager, returns `{authenticated: true, user: {...}}` or `{authenticated: false}`.
4. **Rate limiting middleware** applied to `POST /api/auth/login`: 10 req/min/IP, 5 req/min/email. Returns 429 with `Retry-After` header when exceeded.
5. **Server-side input validation**: rejects empty email, malformed email, empty password with 400 and field-specific messages.
6. **All responses** use the exact message strings from ARCH §8.1.

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-008-1 | Login endpoint MUST be served over HTTPS. HTTP requests are rejected or redirected. | PRD AC-09 |
| TR-008-2 | Session cookie is set with `Secure; HttpOnly; SameSite=Lax; Path=/`. | ARCH §5.2 |
| TR-008-3 | Generic "Invalid email or password." message for ALL credential failures (HTTP 401). | PRD AC-02 |
| TR-008-4 | Validation errors (empty/malformed fields) return HTTP 400 with field-specific messages — distinct from credential failures (HTTP 401). | PRD US-03 |
| TR-008-5 | Rate limiting is per-IP AND per-email. Both limits are checked; the stricter one applies. | ARCH §5.2 |
| TR-008-6 | Passwords are NEVER logged, even in error messages or debug output. | PRD AC-10 |
| TR-008-7 | Request body is parsed as JSON. Non-JSON Content-Type returns 415. | ARCH §8.1 |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-008-1 | `POST /api/auth/login` with valid credentials returns 200 + `{success: true, user: {id, email}}` + `Set-Cookie` header. |
| AC-008-2 | `POST /api/auth/login` with wrong password returns 401 + `{error: "Invalid email or password."}` + NO `Set-Cookie` header. |
| AC-008-3 | `POST /api/auth/login` with unknown email returns 401 + the EXACT same error body as AC-008-2. |
| AC-008-4 | `POST /api/auth/login` with `{"email": "", "password": "x"}` returns 400 + `{error: "Email is required."}`. |
| AC-008-5 | `POST /api/auth/login` with `{"email": "notanemail", "password": "x"}` returns 400 + `{error: "Please enter a valid email address."}`. |
| AC-008-6 | 11 POST requests to `/api/auth/login` from the same IP within 1 minute → 11th request returns 429 + `Retry-After` header. |
| AC-008-7 | `POST /api/auth/logout` with valid session → 200 + `Set-Cookie` with `Max-Age=0` → subsequent access to protected route redirects to login. |
| AC-008-8 | `GET /api/auth/session` with valid session → 200 + `{authenticated: true, user: {id, email}}`. |
| AC-008-9 | Server logs contain authentication events but do NOT contain the plaintext password in any field. |
| AC-008-10 | HTTP request to the login endpoint is rejected or redirected to HTTPS (per PRD AC-09). |

### Dependencies

- TASK-002 (Configuration) — for rate-limit thresholds, landing page URL, cookie settings.
- TASK-006 (AuthService)
- TASK-007 (SessionManager)

---

## TASK-009 — SessionGate Middleware

| Field | Value |
|-------|-------|
| **Task ID** | TASK-009 |
| **Priority** | High |
| **Complexity** | M |

### Description

Implement the server-side middleware that protects authenticated routes. Reads the session cookie from incoming requests, validates it via SessionManager, attaches user context on success, or returns 401 + redirect to login on failure.

### Input

- PRD US-05, AC-07, AC-08
- ARCH §4.2 (SessionGate module), §6.2, §7.3

### Expected Output

1. A `SessionGate` middleware function that:
   - Extracts the session cookie (`sid`) from the request.
   - Calls `SessionManager.validate(token)`.
   - On valid session: attaches `req.user = { id, email }` (or equivalent framework idiom) and passes control to the next handler.
   - On invalid/expired session: for page requests → 302 redirect to `/login?reason=expired`; for API requests → 401 JSON `{error: "Authentication required."}`.
   - On missing cookie: same as invalid session.
2. Configuration: which routes are protected (path patterns), login page URL, API path prefix (to decide redirect vs JSON response).
3. Unit tests with mock SessionManager.

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-009-1 | Determines redirect vs JSON response based on request path or `Accept` header. API routes (`/api/*`) get JSON; page routes get redirect. | ARCH §7.3 |
| TR-009-2 | Does NOT make its own database calls — only calls `SessionManager.validate()`. | Separation of concerns |
| TR-009-3 | Attached user context (`req.user`) includes at minimum `id` and `email`. | ARCH §7.3 |
| TR-009-4 | Expired sessions redirect with `?reason=expired` query parameter so the UI can display an appropriate message. | PRD US-05, AC-08 |
| TR-009-5 | Must not block the login page itself or the auth API endpoints (avoid redirect loops). | Common sense |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-009-1 | Request to a protected page route WITHOUT a session cookie → 302 redirect to `/login`. |
| AC-009-2 | Request to a protected API route (`/api/*`) WITHOUT a session cookie → 401 JSON `{error: "Authentication required."}`. |
| AC-009-3 | Request to a protected route WITH a valid session cookie → passes through; `req.user` is populated. |
| AC-009-4 | Request to a protected route WITH an expired session cookie → 302 redirect to `/login?reason=expired`. |
| AC-009-5 | Request to `/login` page is NOT blocked by the middleware (no redirect loop). |
| AC-009-6 | Request to `POST /api/auth/login` is NOT blocked by the middleware. |

### Dependencies

- TASK-007 (SessionManager)

---

## TASK-010 — LoginPage UI

| Field | Value |
|-------|-------|
| **Task ID** | TASK-010 |
| **Priority** | Medium (P1 stories) |
| **Complexity** | M |

### Description

Build the client-side login form: two fields (email, password), a submit button, client-side validation with inline error messages, and a password visibility toggle. This is a single-page component at the `/login` route with no multi-step wizard.

### Input

- PRD US-03 (Input Validation), US-04 (Password Masking), §9 Usability, §9 Accessibility
- ARCH §4.2 (LoginPage module), §8.1 (API contract)

### Expected Output

1. A `LoginPage` component rendered at route `/login`.
2. Email field with `type="email"`, label, and inline error display.
3. Password field with `type="password"`, label, eye-icon toggle to switch between `password` and `text`, and inline error display.
4. Submit button.
5. Client-side validation on submit (and on blur, after first submit):
   - Empty email → "Email is required."
   - Invalid email format → "Please enter a valid email address."
   - Empty password → "Password is required."
6. On successful submission: POST to `/api/auth/login`, on 200 redirect to landing page.
7. On 401 response: display "Invalid email or password." below the form (not field-specific).
8. On 400 response: display the field-specific error from the server.
9. On 429 response: display "Too many attempts. Please try again later." with a disabled submit button for the Retry-After duration.
10. Tab order: email → password → submit. Enter key submits the form.

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-010-1 | Form is a single page — no multi-step wizard, no separate "forgot password" link (out of scope). | PRD §9 Usability |
| TR-010-2 | Password field masks input by default. Toggle (eye icon) switches between masked and revealed. | PRD US-04 |
| TR-010-3 | All form controls have programmatically associated `<label>` elements. | PRD §9 Accessibility (WCAG 2.1 AA) |
| TR-010-4 | Error messages are announced to screen readers via `aria-describedby` or `aria-live` region. | PRD §9 Accessibility |
| TR-010-5 | Error state is NOT conveyed by color alone — include icon and text. | WCAG 2.1 AA |
| TR-010-6 | Email is trimmed before submission. Password is submitted as-is (including leading/trailing spaces if the user types them). | ARCH §5.2 |
| TR-010-7 | Credentials are sent in the request body as JSON — never in the URL query string. | PRD AC-10 |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-010-1 | Submit with empty email → "Email is required." shown; field receives focus. |
| AC-010-2 | Submit with `notanemail` in email field → "Please enter a valid email address." shown. |
| AC-010-3 | Submit with empty password → "Password is required." shown; field receives focus. |
| AC-010-4 | Both fields empty → email error shown first (one at a time, email takes priority). |
| AC-010-5 | Password field shows dots/asterisks by default. Click eye icon → text is visible. Click again → masked. |
| AC-010-6 | Submit with valid credentials → POST to `/api/auth/login` → 200 response → redirect to landing page. |
| AC-010-7 | Submit with invalid credentials → 401 response → "Invalid email or password." displayed (not field-specific). |
| AC-010-8 | Submit with malformed email → 400 response → field-specific error displayed. |
| AC-010-9 | Tab key moves focus: email → password → toggle button → submit button (in visual order). |
| AC-010-10 | Pressing Enter in either field submits the form. |
| AC-010-11 | After a 429 response, the submit button is disabled for the `Retry-After` duration. |

### Dependencies

- TASK-008 (Auth API endpoints) — for the API contract.

---

## TASK-011 — AuthGuard + Client Routing

| Field | Value |
|-------|-------|
| **Task ID** | TASK-011 |
| **Priority** | Medium |
| **Complexity** | S |

### Description

Implement the client-side route protection: a wrapper component (AuthGuard) that redirects unauthenticated users to `/login`, and redirects authenticated users away from `/login` to the landing page. Also handle the `?reason=expired` query parameter on the login page to display a session-expiry message.

### Input

- PRD US-05, AC-07, AC-08
- ARCH §4.2 (AuthGuard module), §7.3

### Expected Output

1. An `AuthGuard` component (or route guard / higher-order component) that wraps protected page routes.
2. On mount, checks authentication state by calling `GET /api/auth/session`.
3. While checking: shows a loading indicator (not a flash of the protected page, and not a flash of the login page).
4. If unauthenticated: redirect to `/login`.
5. If authenticated and on `/login`: redirect to landing page.
6. On `/login` page: reads `?reason=expired` query param and displays "Your session has expired. Please log in again."

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-011-1 | Auth check uses `GET /api/auth/session` — does NOT check for cookie existence client-side (cookies are `HttpOnly` and invisible to JS). | ARCH §8.3, §5.2 |
| TR-011-2 | No flash-of-wrong-page: the loading/checking state must resolve before rendering either the protected content or redirecting. | UX requirement |
| TR-011-3 | Authenticated user visiting `/login` is redirected away (they should not see the login form). | PRD AC-07 |
| TR-011-4 | Expiry message is displayed based on URL parameter, not session state (because the session is already gone). | PRD US-05 |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-011-1 | Unauthenticated user visits a protected route → redirected to `/login`. |
| AC-011-2 | Authenticated user visits `/login` → redirected to landing page. |
| AC-011-3 | During auth check, a loading indicator is shown (not the protected page content). |
| AC-011-4 | Unauthenticated user visits `/login` → login form is displayed; no redirect loop. |
| AC-011-5 | User visits `/login?reason=expired` → "Your session has expired. Please log in again." is displayed above the form. |

### Dependencies

- TASK-008 (GET /api/auth/session endpoint)
- TASK-010 (LoginPage — for the expiry message placement)

---

## TASK-012 — Integration, Logging & Hardening

| Field | Value |
|-------|-------|
| **Task ID** | TASK-012 |
| **Priority** | Medium |
| **Complexity** | M |

### Description

Wire all modules together end-to-end, implement structured logging for authentication events, and verify all 10 PRD acceptance criteria pass. This task is the final integration gate before the feature is handed off to QA.

### Input

- PRD §6 (all 10 Acceptance Criteria), §9 Accessibility
- ARCH §5.2 (Logging), §5.5 (Observability)
- All prior tasks (TASK-001 through TASK-011)

### Expected Output

1. **End-to-end wiring**: all modules connected — migration → seed → config → hasher → user repo → session store → auth service → session manager → controller → middleware → UI → guard.
2. **Structured logging** for:
   - Login success: `{event: "login_success", email_hash: sha256(email), ip, user_agent, timestamp}`
   - Login failure: `{event: "login_failure", email_hash: sha256(email), ip, user_agent, timestamp}`
   - Logout: `{event: "logout", userId, timestamp}`
   - Session expiry: `{event: "session_expired", userId, reason: "idle"|"absolute", timestamp}`
   - Rate limit hit: `{event: "rate_limit_triggered", ip, email_hash, timestamp}`
3. **NEVER log plaintext passwords** — this must be verified in code review and by inspecting log output.
4. **WCAG 2.1 AA verification**: login form passes automated axe / Lighthouse check with zero violations.
5. **Manual E2E smoke test** covering all 10 PRD acceptance criteria.

### Technical Requirements

| # | Requirement | Source |
|---|-------------|--------|
| TR-012-1 | Log output is structured JSON (one log entry per line). | ARCH §5.5 |
| TR-012-2 | `email_hash` is SHA-256 of the normalized email — not the raw email. This allows correlating failed attempts without storing PII in plaintext in logs. | ARCH §5.2 |
| TR-012-3 | Log level: `info` for success/logout, `warn` for failure/expiry, `warn` for rate limit. | Standard logging practice |
| TR-012-4 | All 10 PRD acceptance criteria (AC-01 through AC-10) must pass. | PRD §6 |
| TR-012-5 | Automated accessibility check returns zero critical or serious violations. | PRD §9 Accessibility |

### Acceptance Criteria

| # | Criterion |
|---|-----------|
| AC-012-1 | Full login flow works end-to-end: seed DB → start server → open `/login` → enter `admin@test.local` / `Test@1234` → redirected to landing page → access protected route → session persists. |
| AC-012-2 | Log output for a successful login contains `event: "login_success"` with `email_hash`, `ip`, `user_agent` — and does NOT contain the plaintext password. |
| AC-012-3 | Log output for a failed login contains `event: "login_failure"` — and does NOT contain the plaintext password. |
| AC-012-4 | Running an accessibility checker (axe-core / Lighthouse) on the login page returns zero critical and zero serious violations. |
| AC-012-5 | All 10 PRD acceptance criteria (AC-01 through AC-10) are verified and pass. |
| AC-012-6 | Submitting the login form with browser DevTools open shows no password in the Network tab URL, request headers, or browser history. |
| AC-012-7 | Session expiry flow works: log in → wait for idle timeout (or manually expire the session in the store) → access protected route → redirected to `/login?reason=expired` → message displayed. |

### Dependencies

- TASK-001 through TASK-011 (all prior tasks).

---

## Task Summary

| Task | Title | Priority | Complexity | Depends On | Unblocks |
|------|-------|----------|------------|------------|----------|
| TASK-001 | Database Schema & Seed Data | High | M | — | TASK-004 |
| TASK-002 | Configuration System | High | S | — | TASK-003, TASK-005, TASK-007, TASK-008 |
| TASK-003 | PasswordHasher | High | S | TASK-002 | TASK-006 |
| TASK-004 | UserRepository | High | S | TASK-001 | TASK-006 |
| TASK-005 | SessionStore | High | M | TASK-002 | TASK-007 |
| TASK-006 | AuthService | High | M | TASK-003, TASK-004 | TASK-008 |
| TASK-007 | SessionManager | High | M | TASK-002, TASK-005 | TASK-008, TASK-009 |
| TASK-008 | Auth API Endpoints | High | M | TASK-002, TASK-006, TASK-007 | TASK-010, TASK-011 |
| TASK-009 | SessionGate Middleware | High | M | TASK-007 | TASK-012 |
| TASK-010 | LoginPage UI | Medium | M | TASK-008 | TASK-011, TASK-012 |
| TASK-011 | AuthGuard + Client Routing | Medium | S | TASK-008, TASK-010 | TASK-012 |
| TASK-012 | Integration, Logging & Hardening | Medium | M | All | QA handoff |

### Suggested Execution Order

```
Wave 1 (parallel):  TASK-001  +  TASK-002  +  TASK-003
Wave 2 (parallel):  TASK-004  +  TASK-005
Wave 3 (parallel):  TASK-006  +  TASK-007
Wave 4 (parallel):  TASK-008  +  TASK-009
Wave 5 (parallel):  TASK-010  +  TASK-011
Wave 6:             TASK-012
```

**Minimum sequential path (critical chain):** TASK-001 → TASK-004 → TASK-006 → TASK-008 → TASK-010 → TASK-012 = **6 steps**.

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 0.1.0 | 2026-06-27 | Architect | Initial task breakdown based on PRD-001 v0.1.0, ARCH-001 v0.1.0. |
