# Architecture Design — User Login

| Field | Value |
|-------|-------|
| **Document ID** | ARCH-001 |
| **Feature** | User Login (Email & Password) |
| **Author** | Architect |
| **Status** | Draft |
| **Version** | 0.1.0 |
| **Created** | 2026-06-27 |
| **Input PRD** | PRD-001 |

---

## 1. Overview

This document defines the technical architecture for the User Login feature. The design follows a **layered, server-side session** model:

- A **single-page login form** collects email and password, validates input client-side, and submits credentials to a REST endpoint over HTTPS.
- The server **verifies credentials** against a user store using a salted password hash, returns a **generic result** (never disclosing whether the email exists), and on success creates a **server-side session** identified by an opaque token stored in a `Secure`, `HttpOnly`, `SameSite` cookie.
- A **session middleware** guards all protected routes, redirecting unauthenticated requests to the login page and authenticated requests away from it.

The architecture is technology-agnostic in its module boundaries and contracts; technology recommendations are provided with rationale in each section.

---

## 2. Goals

| # | Goal | Driven By |
|---|------|-----------|
| G1 | Authenticate a user via email + password and establish a session. | PRD US-01, US-05 |
| G2 | Return a single, generic error message for all credential failures — never leak user-existence information. | PRD US-02, AC-02 |
| G3 | Validate input format (email shape, non-empty fields) both client-side and server-side. | PRD US-03, AC-03, AC-04 |
| G4 | Mask password entry with an optional reveal toggle. | PRD US-04, AC-06 |
| G5 | Serve the login endpoint exclusively over HTTPS and transmit credentials only in the request body. | PRD AC-09, AC-10 |
| G6 | Store passwords as salted hashes; compare using a timing-safe operation. | PRD AC-10, §9 Security |
| G7 | Achieve login response time < 1 second (p95). | PRD §9 Performance |
| G8 | Provide extension points for future features: registration, password reset, account lockout, RBAC. | PRD §4.2 Out of Scope items |

---

## 3. Constraints

| # | Constraint | Source | Architectural Impact |
|---|-----------|--------|---------------------|
| C1 | No social login, no 2FA, no registration, no password reset, no lockout in this iteration. | PRD §4.2 | Keep modules focused; design interfaces so these can be added later without restructuring. |
| C2 | Login page must be a single page with two fields; no wizard. | PRD §9 Usability | Single-route, single-component UI with inline validation. |
| C3 | WCAG 2.1 AA compliance required. | PRD §9 Accessibility | Labels, ARIA attributes, focus management, screen-reader announcements are mandatory — not optional polish. |
| C4 | Technology stack is not yet fixed (the project is greenfield). | Project state | Architecture is described in terms of module boundaries, contracts, and data flow; technology recommendations are advisory. |
| C5 | No existing user store — login is the first consumer. | PRD D1 | The User Repository interface must be designed now; the implementation can be backed by a seed script until registration exists. |

---

## 4. Functional Design

### 4.1 Module Decomposition

```
┌─────────────────────────────────────────────────────┐
│                   PRESENTATION                       │
│  ┌───────────────┐  ┌──────────────┐               │
│  │  LoginPage    │  │  AuthGuard   │               │
│  │  (UI comp)    │  │  (redirect   │               │
│  │               │  │   wrapper)   │               │
│  └───────┬───────┘  └──────┬───────┘               │
├──────────┼──────────────────┼───────────────────────┤
│          │          APPLICATION                     │
│  ┌───────┴───────┐  ┌──────┴───────┐               │
│  │ AuthController│  │SessionGate   │               │
│  │ (REST         │  │ (middleware)  │               │
│  │  endpoint)    │  │              │               │
│  └───────┬───────┘  └──────┬───────┘               │
├──────────┼──────────────────┼───────────────────────┤
│          │            DOMAIN                        │
│  ┌───────┴───────┐  ┌──────┴───────┐               │
│  │ AuthService   │  │SessionManager│               │
│  │ (credential   │  │ (create /    │               │
│  │  verification)│  │  validate /  │               │
│  └───┬───────┬───┘  │  expire)     │               │
│      │       │       └──────┬───────┘               │
├──────┼───────┼──────────────┼───────────────────────┤
│      │       │     INFRASTRUCTURE                    │
│  ┌───┴───┐ ┌─┴────────┐ ┌──┴──────────┐            │
│  │ User  │ │Password  │ │ Session     │            │
│  │Repo   │ │Hasher    │ │ Store       │            │
│  └───────┘ └──────────┘ └─────────────┘            │
└─────────────────────────────────────────────────────┘
```

### 4.2 Module Responsibilities

| Layer | Module | Responsibility | Public Interface |
|-------|--------|---------------|------------------|
| **Presentation** | `LoginPage` | Render form; client-side validation; submit credentials; display errors; password mask toggle. | Single route: `/login` |
| **Presentation** | `AuthGuard` | Wrap protected pages; redirect unauthenticated users to `/login`; redirect authenticated users away from `/login`. | Higher-order component / route wrapper |
| **Application** | `AuthController` | Handle `POST /api/auth/login`; parse request body; delegate to AuthService; set session cookie on success; return JSON response. | `POST /api/auth/login` |
| **Application** | `SessionGate` | Middleware that reads the session cookie, validates it via SessionManager, and attaches user context to the request (or returns 401 + redirect). | Middleware function applied to protected route groups |
| **Domain** | `AuthService` | Orchestrate credential verification: look up user by normalized email, compare password hash, return result. **Must not distinguish "user not found" from "wrong password" in its output.** | `verifyCredentials(email, password) → Result` |
| **Domain** | `SessionManager` | Create session on login; validate session on each request; expire sessions on idle/absolute timeout; provide session cleanup. | `create(userId) → Session`, `validate(token) → Session \| null`, `destroy(token)` |
| **Infrastructure** | `UserRepository` | Look up a user by email (case-insensitive); return user entity with hashed password. Read-only for login. | `findByEmail(email) → User \| null` |
| **Infrastructure** | `PasswordHasher` | Hash a plaintext password; verify a plaintext against a hash using a **timing-safe** comparison. | `hash(plaintext) → Hash`, `verify(plaintext, hash) → bool` |
| **Infrastructure** | `SessionStore` | Persist session data keyed by token; support TTL-based expiry; allow deletion. | `set(token, data, ttl)`, `get(token) → data \| null`, `delete(token)` |

### 4.3 Extension Points (Future Features)

These are NOT implemented now, but the architecture reserves space for them:

| Future Feature | Extension Mechanism |
|---------------|---------------------|
| Registration | Add `UserRepository.create()` and a `RegistrationService`. AuthService and login flow are unchanged. |
| Password Reset | Add `ResetTokenRepository` and `NotificationService`. Add `POST /api/auth/request-reset` and `POST /api/auth/reset-password` endpoints. |
| Account Lockout | Add `failedAttempt` counter in SessionManager or a dedicated `LockoutService`. AuthService checks lockout status before verifying password. |
| RBAC | Add `role` field to the session payload. SessionGate reads roles and passes to authorization middleware. Login flow is unchanged. |
| 2FA | Add a second verification step in AuthService after password check; session is only created after both factors pass. |

---

## 5. Non-Functional Requirements

### 5.1 Performance

| Requirement | Target | Implementation Approach |
|------------|--------|------------------------|
| Login response time | p95 < 1 second | Single DB lookup by indexed email column; bcrypt verify is the dominant cost — target cost factor 12 (~300ms), leaving 700ms for lookup, session creation, and network. |
| Session validation overhead | < 5 ms per request | Session lookup by token from in-memory store (Redis) or fast KV; avoid DB round-trip on every request. |

### 5.2 Security

| Requirement | Implementation |
|------------|---------------|
| Password storage | Salted hash using **bcrypt** (cost factor ≥ 12) or **argon2id** (memory ≥ 64 MB, iterations ≥ 3). bcrypt recommended for broader library support. |
| Timing-safe comparison | PasswordHasher.verify() MUST use a constant-time comparison. Never use `==` or early-exit string compare. |
| Generic error messages | AuthService returns exactly one error variant for all credential failures. The controller maps it to `"Invalid email or password."` with HTTP 401. |
| Credential transmission | Only over HTTPS. Credentials in request body (never query string). `Content-Type: application/json`. |
| Session token security | Cookie flags: `Secure` (HTTPS only), `HttpOnly` (not readable by JS), `SameSite=Lax` (protect against CSRF on login). Token: ≥ 128 bits of entropy from a CSPRNG. |
| Rate limiting | Apply per-IP and per-email rate limiting on `POST /api/auth/login`. Recommended initial threshold: 10 requests / minute / IP, 5 requests / minute / email. This is a **mitigation** for the absence of account lockout. |
| Input sanitization | Email: trim whitespace, normalize to lowercase before lookup. Password: no transformation (pass through as-is to hash comparison). Reject requests with non-JSON content type. |
| Logging | Log authentication events (success, failure) but **never log plaintext passwords**. Log format: `{timestamp, event:"login_success"\|"login_failure", email_hash:sha256(email), ip, user_agent}`. |

### 5.3 Reliability

| Requirement | Implementation |
|------------|---------------|
| Session store failure | If the session store is unreachable, fail closed — return 500. Do NOT fall back to an insecure mode. Circuit-breaker recommended for production. |
| User store failure | If the user DB is unreachable, return 500 with a generic "Service unavailable" message. Do NOT leak infrastructure state. |
| Session cleanup | Expired sessions should be removed lazily (on access) or via a periodic background job. If using Redis, rely on native TTL expiry. |

### 5.4 Scalability

| Dimension | Approach |
|-----------|---------|
| Horizontal scaling | Stateless application tier: session data is stored in a shared session store (Redis), not in process memory. Any app instance can validate any session. |
| Session store scaling | Redis Cluster or a managed Redis-compatible service for multi-instance deployments. For single-instance / dev, an in-memory store suffices. |
| User store scaling | User lookup by email uses a database index. Read replicas can serve lookups if read volume grows beyond a single instance. |

### 5.5 Maintainability

| Aspect | Approach |
|--------|---------|
| Module boundaries | Each module has a single responsibility and a defined interface. Modules depend on interfaces, not implementations (dependency inversion). |
| Configuration | Session TTL, bcrypt cost factor, rate-limit thresholds, and landing-page URL are external configuration values — not hardcoded. |
| Observability | Structured logging for all auth events. Metrics: login success rate, failure rate, response time histogram. These inform the lockout threshold later. |
| Testing surface | Each module can be unit-tested in isolation via its interface. The AuthService can be tested with a mock UserRepository and PasswordHasher. |

---

## 6. System Components

### 6.1 Component Diagram

```
┌──────────────────────────────────────────────────────┐
│                     CLIENT (Browser)                  │
│  ┌─────────┐  ┌──────────┐  ┌────────────────────┐  │
│  │ Login   │  │ Protected│  │ Session Cookie     │  │
│  │ Page    │  │ Pages    │  │ (auto-attached)    │  │
│  └────┬────┘  └────┬─────┘  └────────────────────┘  │
│       │            │                                  │
└───────┼────────────┼──────────────────────────────────┘
        │            │
     HTTPS         HTTPS
        │            │
┌───────┼────────────┼──────────────────────────────────┐
│       ▼            ▼                SERVER            │
│  ┌─────────┐  ┌──────────┐                            │
│  │  Auth   │  │ Session  │                            │
│  │Controller│  │  Gate    │                            │
│  └────┬────┘  └────┬─────┘                            │
│       │            │                                   │
│  ┌────┴────┐  ┌────┴─────┐                            │
│  │  Auth   │  │ Session  │                            │
│  │ Service │  │ Manager  │                            │
│  └──┬───┬──┘  └────┬─────┘                            │
│     │   │          │                                   │
│  ┌──┴─┐┌┴──────┐┌──┴──────┐                           │
│  │User││Passwd ││Session  │                           │
│  │Repo││Hasher ││Store    │                           │
│  └──┬─┘└───────┘└──┬──────┘                           │
│     │               │                                  │
└─────┼───────────────┼──────────────────────────────────┘
      │               │
┌─────┼───────────────┼──────────────────────────────────┐
│     ▼               ▼         DATA STORES              │
│  ┌──────┐      ┌───────┐                               │
│  │ User │      │Session│                               │
│  │  DB  │      │ Store │                               │
│  └──────┘      │(Redis)│                               │
│                └───────┘                               │
└────────────────────────────────────────────────────────┘
```

### 6.2 Component Descriptions

| Component | Type | Stack Recommendation | Notes |
|-----------|------|---------------------|-------|
| **Login Page** | Client-side UI | Framework of choice; see C4. Single-route component at `/login`. | Must be a single page with two fields per PRD §9 Usability. |
| **Protected Pages** | Client-side UI | Framework of choice. | Wrapped by AuthGuard. Exact pages TBD — this architecture only defines the guard mechanism. |
| **AuthController** | Server-side handler | REST framework of choice. Single route: `POST /api/auth/login`. | Stateless beyond session cookie handling. |
| **SessionGate** | Server-side middleware | Framework middleware (Express/Koa/Fastify middleware, or equivalent). | Applied to route groups. Rejects with 401 + redirect to `/login?reason=expired`. |
| **AuthService** | Domain logic | Plain class/function; no framework dependency. | The core business logic. Must be framework-agnostic so it can be unit-tested without HTTP context. |
| **SessionManager** | Domain logic | Plain class/function. | Encapsulates session lifecycle. Depends on SessionStore interface. |
| **UserRepository** | Data access | Interface: `findByEmail(email: string) → User \| null`. Implementation: ORM or raw SQL. | Only read operations needed for login. Write operations added when registration is built. |
| **PasswordHasher** | Utility | Interface: `hash(pw) → string`, `verify(pw, hash) → bool`. Implementation: bcrypt or argon2 library. | The verify method MUST be timing-safe. |
| **SessionStore** | Data access | Interface: `set(token, data, ttl)`, `get(token)`, `delete(token)`. Dev: in-memory Map. Prod: Redis. | Token is the session cookie value. |

---

## 7. Data Flow

### 7.1 Login Request Flow (Happy Path)

```
User                LoginPage       AuthController    AuthService     UserRepo    PasswordHasher  SessionMgr   SessionStore
 │                      │                 │                │              │              │              │             │
 │  1. Enter email+pass │                 │                │              │              │              │             │
 │─────────────────────►│                 │                │              │              │              │             │
 │                      │                 │                │              │              │              │             │
 │                      │ 2. Client-side  │                │              │              │              │             │
 │                      │    validation   │                │              │              │              │             │
 │                      │                 │                │              │              │              │             │
 │                      │ 3. POST /api/auth/login          │              │              │              │             │
 │                      │ {email, password}               │              │              │              │             │
 │                      │────────────────►│                │              │              │              │             │
 │                      │                 │                │              │              │              │             │
 │                      │                 │ 4. Server-side │              │              │              │             │
 │                      │                 │    validation  │              │              │              │             │
 │                      │                 │                │              │              │              │             │
 │                      │                 │ 5. verifyCredentials(email, pass)   │              │              │             │
 │                      │                 │───────────────►│              │              │              │             │
 │                      │                 │                │              │              │              │             │
 │                      │                 │                │ 6. findByEmail(email)           │              │             │
 │                      │                 │                │─────────────►│              │              │             │
 │                      │                 │                │              │              │              │             │
 │                      │                 │                │ 7. User │ null               │              │             │
 │                      │                 │                │◄─────────────│              │              │             │
 │                      │                 │                │              │              │              │             │
 │                      │                 │                │ 8. verify(password, user.hash)  │              │             │
 │                      │                 │                │─────────────────────────────►│              │             │
 │                      │                 │                │              │              │              │             │
 │                      │                 │                │ 9. match / no match           │              │             │
 │                      │                 │                │◄─────────────────────────────│              │             │
 │                      │                 │                │              │              │              │             │
 │                      │                 │ 10. Result     │              │              │              │             │
 │                      │                 │◄───────────────│              │              │              │             │
 │                      │                 │                │              │              │              │             │
 │                      │                 │ 11. [if success] createSession(userId)         │              │             │
 │                      │                 │──────────────────────────────────────────────►│              │             │
 │                      │                 │                │              │              │              │             │
 │                      │                 │                │              │              │ 12. set(token, data, ttl)    │
 │                      │                 │                │              │              │─────────────►│             │
 │                      │                 │                │              │              │              │             │
 │                      │                 │                │              │              │ 13. Session │             │
 │                      │                 │ 14. Session    │              │              │◄─────────────│             │
 │                      │                 │◄───────────────────────────────────────────────│             │
 │                      │                 │                │              │              │              │             │
 │                      │ 15. HTTP 200    │                │              │              │              │             │
 │                      │ {success:true}  │                │              │              │              │             │
 │                      │ Set-Cookie:     │                │              │              │              │             │
 │                      │  sid=<token>    │                │              │              │              │             │
 │                      │◄────────────────│                │              │              │              │             │
 │                      │                 │                │              │              │              │             │
 │ 16. Redirect to      │                 │                │              │              │              │             │
 │     landing page     │                 │                │              │              │              │             │
 │◄─────────────────────│                 │                │              │              │              │             │
```

### 7.2 Login Failure Flow (Condensed)

```
User                AuthController       AuthService        UserRepo / PasswordHasher
 │                      │                    │                      │
 │  POST /api/auth/login│                    │                      │
 │─────────────────────►│                    │                      │
 │                      │ verifyCredentials  │                      │
 │                      │───────────────────►│                      │
 │                      │                    │ findByEmail          │
 │                      │                    │─────────────────────►│
 │                      │                    │                      │
 │                      │                    │ null OR wrong pass   │
 │                      │                    │◄─────────────────────│
 │                      │                    │                      │
 │                      │ Failure (generic)  │                      │
 │                      │◄───────────────────│                      │
 │                      │                    │                      │
 │  HTTP 401            │                    │                      │
 │  {error: "Invalid    │                    │                      │
 │   email or password."}│                   │                      │
 │◄─────────────────────│                    │                      │
```

**Key security design:** Steps that look up the user and compare the hash always execute, even when the user is not found (using a dummy hash comparison). This prevents timing-based user enumeration.

### 7.3 Authenticated Request Flow

```
User         SessionGate      SessionManager    SessionStore    ProtectedResource
 │                │                  │                │                │
 │  GET /dashboard│                  │                │                │
 │───────────────►│                  │                │                │
 │  Cookie: sid=X │                  │                │                │
 │                │                  │                │                │
 │                │ validateSession(X)                │                │
 │                │─────────────────►│                │                │
 │                │                  │ get(X)         │                │
 │                │                  │───────────────►│                │
 │                │                  │                │                │
 │                │                  │ session │ null │                │
 │                │                  │◄───────────────│                │
 │                │                  │                │                │
 │                │ Session │ null   │                │                │
 │                │◄─────────────────│                │                │
 │                │                  │                │                │
 │  [if valid]    │                  │                │                │
 │                │ ─── attach user context ─────────────────────────►│
 │                │                  │                │    Response    │
 │  [if expired]  │                  │                │◄───────────────│
 │                │                  │                │                │
 │  302 /login?reason=expired        │                │                │
 │◄───────────────│                  │                │                │
```

---

## 8. API Design

### 8.1 POST /api/auth/login

Authenticate a user with email and password.

**Request:**
```
POST /api/auth/login
Host: <host>
Content-Type: application/json
```

```json
{
  "email": "user@example.com",
  "password": "s3cret-p@ss"
}
```

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `email` | string | Yes | Non-empty, valid email format (RFC 5322 subset: `x@y.z`). Trimmed and lowercased server-side. |
| `password` | string | Yes | Non-empty. No transformation before hash comparison. |

**Response — Success (200):**
```json
{
  "success": true,
  "user": {
    "id": "usr_abc123",
    "email": "user@example.com"
  }
}
```
- Sets `Set-Cookie: sid=<opaque-token>; Secure; HttpOnly; SameSite=Lax; Path=/`
- Session token: ≥ 128-bit random value, base64url-encoded.
- The client should redirect to the landing page (URL provided in configuration).

**Response — Validation Error (400):**
```json
{
  "error": "Email is required."
}
```
or
```json
{
  "error": "Please enter a valid email address."
}
```
or
```json
{
  "error": "Password is required."
}
```

**Response — Authentication Failure (401):**
```json
{
  "error": "Invalid email or password."
}
```
- **Same message** regardless of whether the email exists or the password was wrong.
- No `Set-Cookie` header.

**Response — Rate Limited (429):**
```json
{
  "error": "Too many attempts. Please try again later."
}
```
- Include `Retry-After` header.

**Response — Server Error (500):**
```json
{
  "error": "Service unavailable. Please try again later."
}
```
- Generic message; no internal details exposed.

### 8.2 POST /api/auth/logout

Terminate the current session.

> ⚠️ **Architect's note:** Logout is not explicitly in the PRD scope, but sessions imply a termination mechanism. This endpoint is included as a **recommended inclusion** — if omitted, sessions expire only by timeout.

**Request:**
```
POST /api/auth/logout
Cookie: sid=<token>
```

**Response — Success (200):**
```json
{
  "success": true
}
```
- Clears the session cookie: `Set-Cookie: sid=; Max-Age=0; Secure; HttpOnly; SameSite=Lax; Path=/`
- Deletes the session from the SessionStore.

**Response — No Session (200):**
```json
{
  "success": true
}
```
- Idempotent: calling logout without a valid session still returns success.

### 8.3 GET /api/auth/session

Return the current session state. Used by the client to check "am I logged in?" without triggering a redirect.

> ⚠️ **Architect's note:** Recommended for the AuthGuard client-side logic. Not in PRD scope but architecturally necessary for a smooth UX (e.g., avoid flash-of-login-page).

**Request:**
```
GET /api/auth/session
Cookie: sid=<token>
```

**Response — Authenticated (200):**
```json
{
  "authenticated": true,
  "user": {
    "id": "usr_abc123",
    "email": "user@example.com"
  }
}
```

**Response — Not Authenticated (200):**
```json
{
  "authenticated": false
}
```
- Returns 200 (not 401) because the endpoint itself is not protected — it answers the question "am I logged in?"

---

## 9. Risks

| # | Risk | Likelihood | Impact | Mitigation | Owner |
|---|------|-----------|--------|------------|-------|
| TR1 | **Timing-based user enumeration** — an attacker measures response-time differences between "user exists + wrong password" (bcrypt runs) and "user doesn't exist" (bcrypt skipped). | Medium | Medium — leaks which emails are registered. | AuthService always runs a password hash comparison, even when the user is not found (use a dummy hash). Response time must be constant regardless of outcome. | Architect → Developer |
| TR2 | **Session fixation** — an attacker sets a known session ID in a victim's browser before login; after login the attacker uses the same ID. | Low | High — account takeover. | Regenerate the session token on every successful login. Never reuse a pre-existing session token. | Developer |
| TR3 | **CSRF on login** — an attacker forges a login request from a different origin, logging the victim into the attacker's account (login CSRF). | Low | Medium — victim may unknowingly use attacker's account. | `SameSite=Lax` on session cookie prevents cross-origin cookie attachment. Additionally, a CSRF token on the login form is recommended if `SameSite=None` is ever used. | Developer |
| TR4 | **bcrypt cost factor drift** — if the cost factor is too low today, passwords are weak; if too high, p95 latency target is breached. | Medium | Medium — security/performance trade-off. | Benchmark bcrypt on the target deployment hardware before finalizing the cost factor. Start at 12; adjust based on measured p95. Document the chosen cost factor in the deployment configuration. | Architect → Developer |
| TR5 | **Session store as single point of failure** — if Redis is down, all authenticated requests fail. | Low | High — complete outage for authenticated users. | Circuit breaker + short timeout on session store calls. Consider a local cache as a fallback for read-only session validation (trade-off: stale sessions survive until TTL). Architect recommends starting without the fallback and adding it if operational data warrants. | Architect |
| TR6 | **No user store exists yet** — login is the first feature; there is no existing database schema, migration system, or seed-data mechanism. | Certain | High — development blocked. | Design the User schema and a seed-data script as part of the architecture. This is a prerequisite task before Developer can begin AuthService implementation. | Architect (task breakdown) |
| TR7 | **Rate limiting as only brute-force defense** — without account lockout, rate limiting is the sole automated defense. If rate limiting is misconfigured, brute-force is possible. | Medium | Medium — security gap. | Default rate-limit thresholds must be conservative. Log and alert on rate-limit triggers. Prioritize the lockout fast-follow PRD. | Developer → DevOps |

---

## 10. Dependencies

### 10.1 Internal Dependencies

| # | Dependency | Status | Resolution |
|---|-----------|--------|------------|
| ID1 | **User database schema + seed script** — a `users` table must exist with at minimum: `id`, `email` (unique, indexed), `password_hash`. A seed script must create test accounts for development and QA. | **Blocking** | Design schema as part of this architecture; seed script as a prerequisite task. |
| ID2 | **Configuration system** — externalized config for: session TTL, bcrypt cost factor, rate-limit thresholds, landing page URL, cookie domain. | **Blocking** | Use environment variables or a config file. No hardcoded values. |
| ID3 | **Logging infrastructure** — structured logging (JSON) with levels. Required for auth event audit trail. | **Required** | Use the project's standard logger. If none exists, select one. |

### 10.2 External Dependencies

| # | Dependency | Status | Resolution |
|---|-----------|--------|------------|
| ED1 | **TLS certificate / HTTPS termination** — the login endpoint must be served over HTTPS. | **Blocking** (PRD D3) | Verify with the deployment environment. Use a reverse proxy (nginx, Caddy) or cloud load balancer for TLS termination. Self-signed cert acceptable for dev; proper cert for staging/prod. |
| ED2 | **Session store (Redis)** — required for multi-instance deployments and session persistence across restarts. | **Required** (PRD D2) | Use Redis for production. In-memory Map acceptable for single-instance dev. The SessionStore interface abstracts the backend — swapping implementations requires zero changes to SessionManager or above. |
| ED3 | **User store (Database)** — PostgreSQL, MySQL, or equivalent relational DB with indexed email column. | **Blocking** (PRD D1) | Schema design is part of this architecture. The UserRepository interface abstracts the DB — the ORM/driver choice is a Developer decision. |

### 10.3 Interface Contracts (Dependency Inversion)

All domain modules depend on interfaces, not implementations. This allows:
- Unit testing with mock implementations.
- Swapping infrastructure (e.g., Redis → Memcached) without changing domain logic.
- Independent development of modules against contracts.

```
AuthService  ──depends on──►  UserRepository (interface)
                              PasswordHasher (interface)
                              SessionManager (interface)

SessionManager ──depends on──► SessionStore (interface)

AuthController ──depends on──► AuthService (interface)
                               SessionManager (interface)
```

---

## 11. Database Schema

> ⚠️ This section is included to resolve dependency TR6/ID1. The schema design is an architectural deliverable because it is a prerequisite for implementation.

### 11.1 `users` Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID or ULID | PRIMARY KEY | Unique user identifier. Not auto-increment integer — avoids user enumeration. |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL, INDEXED | Stored in normalized form (lowercased, trimmed). The UNIQUE constraint enforces one-account-per-email at the DB level. |
| `password_hash` | VARCHAR(255) | NOT NULL | bcrypt hash output (60 characters for bcrypt). Never store plaintext. |
| `created_at` | TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT NOW() | Account creation time. Useful for audit and future "password age" policies. |
| `updated_at` | TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT NOW() | Last update time. Updated when password changes (future feature). |

**Index:**
```sql
CREATE UNIQUE INDEX idx_users_email ON users (LOWER(email));
-- OR store normalized and use: CREATE UNIQUE INDEX idx_users_email ON users (email);
```

### 11.2 `sessions` Table (if using DB-backed sessions)

> Only needed if the SessionStore is DB-backed. If using Redis, session schema is key-value with TTL.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `token` | VARCHAR(255) | PRIMARY KEY | Opaque session token (≥ 128 bits, base64url-encoded). |
| `user_id` | UUID | NOT NULL, REFERENCES users(id) ON DELETE CASCADE | Owning user. |
| `data` | JSONB | DEFAULT '{}' | Session payload (user context, roles in future). |
| `created_at` | TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT NOW() | Session creation. |
| `expires_at` | TIMESTAMP WITH TIME ZONE | NOT NULL | Absolute expiry. Idle expiry is enforced in application logic by updating this on activity. |
| `last_accessed_at`| TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT NOW() | Updated on each authenticated request. Used for idle timeout enforcement. |

### 11.3 Seed Data

A seed script must create at minimum these test accounts for development and QA:

| Email | Password (plaintext) | Purpose |
|-------|---------------------|---------|
| `admin@test.local` | `Test@1234` | Valid account — happy path testing |
| `user@test.local` | `Test@1234` | Valid account — multi-user testing |

The seed script hashes these passwords at runtime using the same PasswordHasher module used in production.

---

## 12. Configuration Schema

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `SESSION_IDLE_TIMEOUT_MINUTES` | integer | 30 | Session expires after this many minutes of inactivity. |
| `SESSION_ABSOLUTE_TIMEOUT_HOURS` | integer | 8 | Session expires after this many hours regardless of activity. |
| `BCRYPT_COST_FACTOR` | integer | 12 | bcrypt cost factor. Must be benchmarked on target hardware. |
| `LOGIN_RATE_LIMIT_PER_IP_PER_MIN` | integer | 10 | Max login requests per IP per minute. |
| `LOGIN_RATE_LIMIT_PER_EMAIL_PER_MIN` | integer | 5 | Max login requests per email per minute. |
| `LANDING_PAGE_URL` | string | `/dashboard` | Redirect target after successful login. |
| `LOGIN_PAGE_URL` | string | `/login` | Login page route. |
| `SESSION_COOKIE_DOMAIN` | string | (empty = current domain) | Cookie domain scope. |
| `SESSION_COOKIE_SECURE` | boolean | true | `Secure` flag. Set to false only for localhost dev without TLS. |

---

## 13. Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 0.1.0 | 2026-06-27 | Architect | Initial architecture based on PRD-001 v0.1.0. |
