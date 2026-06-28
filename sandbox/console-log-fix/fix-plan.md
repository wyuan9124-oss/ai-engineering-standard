# Fix Plan

## Bug Reference

ConsoleEmailService: uses console.log instead of structured logger (SEC-002)

## Scope

Minimal. Single file modification + one new file.

## Changes

| File | Action | Description |
|------|--------|-------------|
| `src/logger.ts` | **NEW** | Simple structured logger with JSON format, levels, and correlationId support |
| `src/email-service.ts` | **MODIFY** | Replace console.log() calls with structured logger |
| `tests/logger.test.ts` | **NEW** | Unit test for the logger |

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|:---:|:---:|-----------|
| Logger changes email format | Low | Low | The ConsoleEmailService is dev-only. No production impact. |
| Breaking EmailService interface | Low | High | Only change ConsoleEmailService internals. Interface unchanged. |
| Logger introduces new dependency | Low | Low | Simple implementation, no external dependencies. |

## Rollback Strategy

Revert `src/email-service.ts` to the previous version and delete `src/logger.ts`.

## Verification

1. Unit test for logger verifies JSON output format
2. ConsoleEmailService test verifies logger is called
3. Manual review of log output format
