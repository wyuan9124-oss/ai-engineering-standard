# Root Cause Analysis

## Root Cause

The Developer who implemented ConsoleEmailService used `console.log()` because:

1. The project did not have a structured logger utility available
2. The Developer Implementation Checklist (v0.4.0) did not explicitly require "All logging uses structured logger, not console.log()"
3. The Logging Mandate (L1) requires structured logging, but the checklist gap allowed the violation to pass

## Why This Happened

| Factor | Detail |
|--------|--------|
| Missing utility | No logger.ts existed. The Developer had to either create one or use console.log. |
| Checklist gap | The Implementation Checklist Logging section (v0.4.0) had "No sensitive data is logged" but not "No console.log / structured logger required" |
| Review gap | The Reviewer did not catch it (focused on correctness, not logging format) |
| Security catch | The Security Engineer caught it as SEC-002 |

## Evidence

The v0.4.0 password-reset validation report documents this as Problem 3:

> **Problem 3: console.log in email-service.ts**
> Description: The ConsoleEmailService uses console.log() directly instead of the structured logger.
> Recommendation: Update the Developer Implementation Checklist to include a specific check for "All logging uses structured logger, not console.log()."

## Fix Approach

1. Create `logger.ts` — a simple structured logger producing JSON-formatted output
2. Update `ConsoleEmailService` to use the structured logger instead of `console.log()`
3. Add a test for the logger

## Prevention

- ✅ Sprint 3 added "All logging uses structured logger, not console.log()" to the Developer Implementation Checklist
- ✅ Sprint 3 added the same check to the Task Contract Implementation Checklist
- 🔄 This fix validates that the new checklist items prevent recurrence
