# Playbook: Fix Bug

Version: 0.3.0

---

## Goal

Fix a bug in an existing AES project with minimal process overhead.

---

## Prerequisites

- Bug report with reproduction steps
- Access to the affected project

---

## Steps

### 1. Document the Bug

Create `sandbox/<bug-name>/bug-report.md`:

- Bug description
- Reproduction steps
- Expected behavior
- Actual behavior
- Environment (OS, browser, version)
- Severity (Critical / High / Medium / Low)

### 2. Root Cause Analysis

Role: **Developer** or **Architect** (depending on complexity)

- Identify the root cause, not just the symptom.
- Document the root cause in the bug report.
- If the root cause is unclear, do NOT start coding — investigate further.

### 3. Fix Design (for non-trivial bugs)

For bugs that:

- Span multiple modules
- Require data migration
- Could introduce new risks

Write a brief fix plan:

- What will change?
- What is the risk of the fix?
- What tests will verify the fix?

### 4. Implementation

Role: **Developer**

- Write a failing test that reproduces the bug.
- Implement the fix.
- Verify the test passes.
- Run the full test suite to check for regressions.

### 5. Code Review

Role: **Reviewer**

- Verify the fix addresses the root cause, not just the symptom.
- Check for similar bugs in related code.

### 6. Validation

- Verify the original reproduction steps no longer trigger the bug.
- Test edge cases.

### 7. Release

- Update CHANGELOG under "Fixed".
- Follow release process if the fix is user-facing.

---

## Notes

- Bug fixes do not require a full PRD unless the fix introduces new behavior.
- If the bug reveals a design flaw, escalate to the Architect before fixing.
- Always add a regression test for every bug fixed.
