# Task Breakdown — Password Reset

Generated from Architecture Document. 5 tasks, dependency-ordered.

---

## TASK-PR01: TokenStore

Task ID

TASK-PR01

---

## Title

Implement TokenStore — in-memory token storage with expiry

---

## Description

Implement an in-memory token store that supports save, get, and delete operations. The get operation must enforce expiry (60 minutes) and single-use semantics.

---

## Input

- Architecture §5.2 (TokenStore), §6.1 (Data Model)

---

## Expected Output

- `backend/src/token-store.ts` — TokenStore implementation
- `backend/tests/token-store.test.ts` — Unit tests

---

## Technical Requirements

- Store tokens in a `Map<string, TokenData>`
- TokenData: `{ token, email, createdAt, used }`
- get(): check expiry (60 min), check not used, mark as used before returning
- save(): store token data
- delete(): remove token
- Use structured logging for all operations (rules/logging-mandate.md)

---

## Acceptance Criteria

- [ ] Token can be saved and retrieved
- [ ] Expired token (> 60 min) is rejected
- [ ] Used token is rejected on second get
- [ ] Non-existent token returns null
- [ ] Logging includes correlationId and operation name

---

## Dependencies

- None (pure in-memory, no external deps)

---

## Priority

High

---

## Estimated Complexity

S (Small — single class, ~50 lines of logic)

---

## TASK-PR02: TokenService

Task ID

TASK-PR02

---

## Title

Implement TokenService — token generation, verification, invalidation

---

## Description

Implement token generation using crypto.randomBytes (128-bit entropy), token verification against the TokenStore, and token invalidation.

---

## Input

- Architecture §5.2 (TokenService), §9 (Security Design: 128-bit entropy)
- TASK-PR01 (TokenStore)

---

## Expected Output

- `backend/src/token-service.ts` — TokenService implementation
- `backend/tests/token-service.test.ts` — Unit tests

---

## Technical Requirements

- generateToken(email): generate 16 random bytes (128-bit), hex-encode to 32 chars, save to TokenStore, return token
- verifyToken(token): delegate to TokenStore.get(), return `{ valid, email }` or `{ valid: false, reason }`
- invalidateToken(token): delegate to TokenStore.delete()
- Use crypto.randomBytes from Node.js built-in crypto module
- Structured logging per rules/logging-mandate.md

---

## Acceptance Criteria

- [ ] Generated token is 32 hex characters
- [ ] Generated token is saved to TokenStore
- [ ] Verification of valid token returns `{ valid: true, email }`
- [ ] Verification of expired token returns `{ valid: false, reason: "expired" }`
- [ ] Verification of used token returns `{ valid: false, reason: "used" }`
- [ ] Invalidation removes token from store

---

## Dependencies

- TASK-PR01 (TokenStore)

---

## Priority

High

---

## Estimated Complexity

S (Small — thin wrapper over TokenStore + crypto, ~40 lines)

---

## TASK-PR03: EmailService

Task ID

TASK-PR03

---

## Title

Implement EmailService interface + ConsoleEmailService

---

## Description

Define an EmailService interface with a sendResetEmail method. Implement ConsoleEmailService that logs the reset link to the console (for development/testing). The interface enables future production implementations (SMTP, SendGrid, etc.).

---

## Input

- Architecture §5.2 (EmailService), §8 (NFR-P001)

---

## Expected Output

- `backend/src/email-service.ts` — Interface + ConsoleEmailService

---

## Technical Requirements

- EmailService interface: `sendResetEmail(email: string, token: string): Promise<void>`
- ConsoleEmailService: log the reset URL to console with correlationId
- Reset URL format: `http://localhost:3000/reset-password?token={token}`

---

## Acceptance Criteria

- [ ] EmailService interface is defined (TypeScript interface or abstract class)
- [ ] ConsoleEmailService implements EmailService
- [ ] sendResetEmail logs email, token, and reset URL to console

---

## Dependencies

- None

---

## Priority

Medium

---

## Estimated Complexity

XS (Extra Small — interface + simple class, ~20 lines)

---

## TASK-PR04: Extend UserRepository

Task ID

TASK-PR04

---

## Title

Extend UserRepository with updatePassword method

---

## Description

Add an updatePassword method to the existing UserRepository that updates the password_hash column for a given user ID. The method must handle the case where the user does not exist.

---

## Input

- Architecture §5.2 (UserRepository extension)
- Existing login-feature UserRepository

---

## Expected Output

- Modified `backend/src/user-repository.ts` — add updatePassword method
- `backend/tests/user-repository.test.ts` — add test for new method

---

## Technical Requirements

- Method signature: `updatePassword(userId: string, newHash: string): Promise<boolean>`
- Return true if update succeeded, false if user not found
- Use parameterized SQL query (Security Mandate S7)
- Never log the password hash (Security Mandate L4)

---

## Acceptance Criteria

- [ ] updatePassword updates the password_hash for existing user
- [ ] updatePassword returns false for non-existent user ID
- [ ] Uses parameterized query (not string concatenation)
- [ ] Password hash is NOT logged

---

## Dependencies

- Existing UserRepository module

---

## Priority

High

---

## Estimated Complexity

S (Small — add one method to existing class, ~20 lines)

---

## TASK-PR05: ResetRoutes

Task ID

TASK-PR05

---

## Title

Implement ResetRoutes — HTTP endpoints for password reset flow

---

## Description

Implement three Express route handlers: reset-request (POST), reset-verify (GET), reset-confirm (POST). These integrate TokenService, EmailService, and UserRepository to implement the complete password reset flow.

---

## Input

- Architecture §7 (API Design), §6.2 (Data Flow)
- TASK-PR02 (TokenService)
- TASK-PR03 (EmailService)
- TASK-PR04 (UserRepository extension)

---

## Expected Output

- `backend/src/reset-routes.ts` — Express router with 3 endpoints
- `backend/tests/reset-routes.test.ts` — Integration tests

---

## Technical Requirements

- POST /api/auth/reset-request: validate email format → TokenService.generateToken → EmailService.sendResetEmail → always return same success message (enumeration prevention)
- GET /api/auth/reset-verify?token=: validate token param → TokenService.verifyToken → return success or error
- POST /api/auth/reset-confirm: validate inputs → TokenService.verifyToken → validate password strength → UserRepository.findByEmail → PasswordHasher.hashPassword → UserRepository.updatePassword → TokenService.invalidateToken → return success
- All endpoints: structured logging with correlationId
- All endpoints: input validation at boundary (Security Mandate S1)
- Password validation: ≥ 8 chars, ≥ 1 letter, ≥ 1 digit
- Error responses must not leak internal state

---

## Acceptance Criteria

- [ ] POST /api/auth/reset-request returns same response for registered and unregistered emails
- [ ] POST /api/auth/reset-request with invalid email format returns 400
- [ ] GET /api/auth/reset-verify with valid token returns 200
- [ ] GET /api/auth/reset-verify with expired token returns 400 with "expired" message
- [ ] GET /api/auth/reset-verify with used token returns 400 with "already used" message
- [ ] POST /api/auth/reset-confirm with valid token and valid password returns success
- [ ] POST /api/auth/reset-confirm with weak password returns 400 with validation message
- [ ] POST /api/auth/reset-confirm with invalid token returns 400
- [ ] Successful reset invalidates the token
- [ ] Successful reset updates the password in UserRepository
- [ ] All endpoints include correlationId in logs

---

## Dependencies

- TASK-PR02 (TokenService)
- TASK-PR03 (EmailService)
- TASK-PR04 (UserRepository extension)
- Existing PasswordHasher
- Existing logger

---

## Priority

High

---

## Estimated Complexity

M (Medium — 3 endpoints with validation logic, ~100 lines)
