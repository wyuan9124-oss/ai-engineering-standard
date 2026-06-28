# Bug Fix Workflow

Version: 0.5.0

---

## Goal

Define the standard workflow for fixing a bug in an AES project with appropriate process overhead based on bug severity.

Bug fixes do not require a full PRD or Architecture Document unless the fix introduces new behavior or reveals a design flaw requiring architecture change.

---

## Step 1

Bug Report

Role

Anyone (User, QA, Developer, Reviewer)

Output

Bug Report (sandbox/<bug-name>/bug-report.md)

Must include:
- Bug description
- Reproduction steps (given/when/then format preferred)
- Expected behavior
- Actual behavior
- Environment (OS, browser, version, deployment)
- Severity (Critical / High / Medium / Low — see Step 2 for definitions)

Contract

N/A (informal report)

---

## Step 2

Triage

Role

Developer or Architect (depending on complexity)

Criteria

| Severity | Definition | Action |
|----------|------------|--------|
| Critical | Production outage, data loss, security breach | Immediate fix, hotfix workflow |
| High | Major feature broken, no workaround | Fix in current sprint |
| Medium | Feature partially broken, workaround exists | Fix in next sprint |
| Low | Cosmetic, edge case, non-blocking | Fix when convenient |

Output

Triaged Bug Report (severity confirmed, priority assigned)

Gate

If severity is Critical or High, proceed immediately to Step 3. If a security vulnerability (S1-S7 violation), escalate to Security Engineer before fixing.

---

## Step 3

Root Cause Analysis

Role

Developer or Architect

Action

- Identify the root cause, not just the symptom.
- Document the root cause in the bug report.
- If the root cause is unclear, do NOT start coding — investigate further.
- If the bug reveals a design flaw, escalate to the Architect before fixing.

Output

Bug Report with root cause identified

---

## Step 4

Fix Design (for non-trivial bugs)

Role

Developer

Condition

Required for bugs that:
- Span multiple modules
- Require data migration
- Could introduce new risks
- Touch security-critical code

Output

Fix Plan (brief, included in bug report or separate fix-plan.md)

Must include:
- What will change?
- What is the risk of the fix?
- What tests will verify the fix?
- What is the rollback strategy?

---

## Step 5

Implementation

Role

Developer

Action

- Write a failing test that reproduces the bug.
- Implement the fix.
- Verify the test passes.
- Run the full test suite to check for regressions.
- Follow all Tier 1 Mandates (Security, Logging, Code Completion).

Output

Source Code + Tests

Contract

contracts/task.md (abbreviated — only sections: Description, Acceptance Criteria, Technical Requirements, Implementation Checklist)

---

## Step 6

Code Review

Role

Reviewer

Output

Review Report

Contract

contracts/review.md

Action

- Verify the fix addresses the root cause, not just the symptom.
- Check for similar bugs in related code.
- Verify regression test quality.
- Verify no new security issues introduced.

Gate

Code Review is a mandatory gate. No Critical or Major findings may remain unresolved.

---

## Step 7

Security Review

Role

Security Engineer

Output

Security Review Report

Contract

contracts/review.md (security-focused)

Condition

Full security review required for:
- Security-related bugs (auth, authorization, data protection)
- Bugs in code that handles sensitive data
- Bugs that modify authentication or authorization logic

Abbreviated review (checklist only, no full threat model) for:
- UI bugs
- Non-sensitive business logic bugs
- Documentation bugs

Gate

Security review is a mandatory gate for security-related bugs. No Critical or High findings may remain unresolved.

---

## Step 8

Testing

Role

QA

Output

Test Report

Contract

contracts/test-report.md

Action

- Verify the original reproduction steps no longer trigger the bug.
- Test edge cases identified during root cause analysis.
- Run regression tests for the affected module.
- Verify all acceptance criteria from the Task (if used) are met.

Gate

Testing is a mandatory gate. No Blocker or Critical defects may remain unresolved. QA provides a Go / No-Go / Go with Conditions recommendation.

---

## Step 9

Release

Role

Documentation Engineer

Output

Release Note + CHANGELOG update + Git Tag

Contract

contracts/release.md

Action

- Update CHANGELOG under "Fixed" with bug reference.
- Reference the bug report in the release note.
- If the fix is user-facing, follow the standard release process.
- If the fix is internal (infrastructure, refactoring), a lightweight note is sufficient.

Gate

Final Audit: verify all upstream gates passed, bug report is complete, and CHANGELOG is updated.

---

## Quality Gates Summary

| Gate | Step | Enforced By | Pass Condition |
|------|:---:|-------------|----------------|
| Triage | 2 | Developer/Architect | Severity confirmed, priority assigned |
| Code Review | 6 | Reviewer | No Critical/Major findings unresolved |
| Security Review | 7 | Security Engineer | No Critical/High findings (full) or checklist passed (abbreviated) |
| Testing | 8 | QA | Original bug not reproducible, regressions pass |
| Final Audit | 9 | Documentation Engineer | All gates passed, CHANGELOG updated |

---

## Rules Integration

All roles must comply with AES Rules according to the three-tier loading system defined in rules/rule-priority.md:

| Tier | Activation | Applies To |
|------|------------|------------|
| **Tier 1 (Mandates)** | Always-On — every session | All roles, all steps |
| **Tier 2 (Principles)** | Contextual — when relevant | Role-specific |
| **Tier 3 (Skills)** | On-Demand — loaded by path or reference | Future extension |

---

## Related Documents

- playbooks/fix-bug.md (step-by-step guide, superseded by this workflow)
- workflows/feature.md (full development workflow)
- workflows/hotfix.md (expedited variant for Critical bugs)
