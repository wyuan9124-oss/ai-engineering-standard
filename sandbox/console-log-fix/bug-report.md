# Bug Report

## Bug Description

ConsoleEmailService uses `console.log()` for output instead of a structured logger.

## Reproduction Steps

1. Open `sandbox/password-reset/backend/src/email-service.ts`
2. Search for `console.log` — 6 occurrences found in `ConsoleEmailService.sendResetEmail()`
3. All log output uses unstructured string formatting

## Expected Behavior

All logging should use a structured logger producing JSON-formatted output, as required by Logging Mandate L1 (Structured Logging).

## Actual Behavior

ConsoleEmailService uses `console.log()` with string concatenation:

```typescript
console.log("=" .repeat(60));
console.log("[EMAIL] Password Reset");
console.log(`  To:       ${email}`);
```

## Environment

- Project: password-reset (v0.4.0 validation project)
- File: `sandbox/password-reset/backend/src/email-service.ts`
- Service: ConsoleEmailService
- AES Version: v0.5.0

## Severity

Low — The ConsoleEmailService is a development/testing implementation. Deferred from v0.4.0 validation (SEC-002).

## Detection Source

Security Review (v0.4.0 password-reset validation), finding SEC-002 by Security Engineer.
