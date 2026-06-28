# Hotfix Workflow

Version: 0.5.0

---

## Goal

Define an expedited workflow for fixing Critical-severity bugs that require immediate production intervention.

Hotfix is a fast-track variant of the Bug Fix Workflow. It reduces process overhead while maintaining essential safety checks. Use only for Critical-severity bugs — any lower severity must use the standard Bug Fix Workflow.

---

## Step 1

Bug Report (Critical only)

Role

Anyone

Output

Bug Report (sandbox/<hotfix-name>/bug-report.md)

Must include:
- Bug description
- Reproduction steps
- Impact assessment (what is broken, who is affected)
- Severity confirmation: **Critical** — production outage, data loss, or security breach

Gate

Only Critical-severity bugs qualify for hotfix. If the bug is High or lower, redirect to the Bug Fix Workflow.

---

## Step 2

Quick Triage + Fix Plan (combined)

Role

Developer + Architect

Output

Triaged Bug Report + Fix Plan (in a single document)

Action

- Confirm the root cause (brief investigation, < 30 minutes).
- Define the fix scope (minimal change to resolve the issue).
- Define the rollback strategy (must be tested before deployment).
- If the fix cannot be validated within 1 hour, escalate to Bug Fix Workflow instead.

Gate

Architect must approve the fix plan before implementation begins. No hotfix bypasses Architect approval.

---

## Step 3

Implementation

Role

Developer

Action

- Implement the minimal fix. Do not refactor, optimize, or fix unrelated issues.
- Write a regression test that reproduces the bug.
- Verify the test passes.
- Run tests for the affected module only (full suite is optional at this stage).
- Follow all Tier 1 Mandates (Security, Logging, Code Completion).

Output

Source Code + Regression Test

---

## Step 4

Expedited Code Review

Role

Reviewer (single reviewer, not pair)

Output

Review Report (lightweight — focus on correctness and security)

Action

- Verify the fix addresses the root cause, not just the symptom.
- Verify no new security issues introduced.
- Verify rollback plan is viable.
- Do NOT block on style, naming, or non-functional concerns (these can be fixed post-hotfix).

Gate

Code Review is a mandatory gate. No Critical findings may remain. Major findings must be acknowledged and scheduled for post-hotfix remediation. Single reviewer approval is sufficient.

---

## Step 5

Expedited Security Review

Role

Security Engineer

Output

Security Review Report (abbreviated — Security Mandate checklist only)

Action

- Run Security Mandate checklist for the changed files only.
- Verify no secrets exposed.
- Verify input validation at changed boundaries.
- No full threat model required.

Gate

Security Review is a mandatory gate. No Critical or High findings may remain unresolved.

---

## Step 6

Focused Testing

Role

QA

Output

Test Report (abbreviated — regression-focused)

Action

- Verify the original reproduction steps no longer trigger the bug.
- Run regression tests for the affected module.
- Verify the rollback plan works.
- Full test suite is optional — can be run post-deployment.

Gate

Testing is a mandatory gate. The bug must not be reproducible. QA provides a Go / No-Go recommendation.

---

## Step 7

Emergency Release

Role

Documentation Engineer

Output

Release Note + CHANGELOG update + Git Tag + Deployment

Contract

contracts/release.md (abbreviated — skip migration notes if not applicable)

Action

- Update CHANGELOG under "Fixed" with hotfix reference.
- Tag as PATCH version bump (e.g., v1.0.0 → v1.0.1).
- Deploy to production.
- Monitor for 30 minutes post-deployment.
- Schedule a post-mortem within 24 hours.

Gate

Final Audit: verify all upstream gates passed. Emergency release is approved by Architect.

---

## Post-Hotfix

Within 24 hours of hotfix deployment:

1. **Post-Mortem:** Document what happened, why, and how to prevent recurrence.
2. **Full Test Suite:** Run the complete test suite (if not done during deployment).
3. **Code Cleanup:** Address any review comments deferred during expedited review.
4. **Root Cause Fix:** If the hotfix was a workaround (not a true fix), schedule the permanent fix.

---

## Quality Gates Summary

| Gate | Step | Enforced By | Pass Condition |
|------|:---:|-------------|----------------|
| Severity Check | 1 | Developer | Only Critical bugs proceed |
| Fix Plan Approval | 2 | Architect | Plan approved, rollback defined |
| Expedited Code Review | 4 | Reviewer (single) | No Critical findings |
| Expedited Security Review | 5 | Security Engineer | Mandate checklist passed |
| Focused Testing | 6 | QA | Bug not reproducible |
| Emergency Release | 7 | Documentation Engineer | All gates passed, deployed |

---

## Comparison: Hotfix vs Bug Fix Workflow

| Dimension | Bug Fix Workflow | Hotfix Workflow |
|-----------|-----------------|-----------------|
| Bug severity | Any | Critical only |
| Root cause analysis | Full | Quick (< 30 min) |
| Fix design | Required for complex bugs | Combined with triage |
| Code review | Full, pair | Single reviewer |
| Security review | Full or abbreviated | Checklist only |
| Test suite | Full | Module + regression |
| Release | Standard | Emergency |
| Post-mortem | Optional | Required within 24h |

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

- workflows/bug-fix.md (standard bug fix workflow)
- workflows/feature.md (full development workflow)
- playbooks/fix-bug.md (step-by-step bug fix guide)
