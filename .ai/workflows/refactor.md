# Refactor Workflow

Version: 0.5.0

---

## Goal

Define the standard workflow for refactoring existing code in an AES project.

Refactoring changes the internal structure of code without changing its external behavior. No new features are added during a refactor. If the refactor is a prerequisite for a feature, the Feature Workflow should be used instead, with the refactor as a task within it.

---

## Step 1

Refactor Proposal

Role

Developer or Architect

Output

Refactor Proposal (sandbox/<refactor-name>/refactor-proposal.md)

Must include:
- What code is being refactored (file paths, modules)
- Why the refactor is needed (motivation)
- Current structure vs. target structure
- Success criteria (how will we know the refactor is correct?)
- Risk assessment (what could break)

Must NOT include:
- New features or behavior changes
- Business requirement changes

Contract

N/A (informal proposal)

---

## Step 2

Architecture Review

Role

Architect

Output

Architecture Approval (approved / rejected / needs revision)

Action

- Review the refactor proposal for architectural alignment.
- Verify the refactor does not introduce new behavior.
- Identify affected downstream consumers.
- Estimate effort and risk.
- Approve, reject, or request revisions.

Gate

Architecture Review is a mandatory gate. No refactor may proceed without Architect approval.

---

## Step 3

Task Breakdown

Role

Architect

Output

Task List (one .md file per task)

Contract

contracts/task.md (abbreviated — sections: Description, Expected Output, Acceptance Criteria, Dependencies, Risks)

Template

templates/task.md

Action

- Break the refactor into small, independently verifiable tasks.
- Each task must have clear acceptance criteria (e.g., "All tests pass before and after").
- Each task must reference the refactor proposal.

---

## Step 4

Implementation

Role

Developer

Action

- Implement each task one at a time, in dependency order.
- After each task, run the full test suite to verify no regressions.
- Do NOT change external behavior — if you need to add a feature, it is not a refactor.
- Follow all Tier 1 Mandates (Security, Logging, Code Completion).
- If the refactor requires changing public APIs, document migration notes.

Output

Source Code (modified files)

---

## Step 5

Code Review

Role

Reviewer

Output

Review Report

Contract

contracts/review.md

Action

- Verify the refactor preserves existing behavior.
- Check that tests pass before and after (no regression).
- Verify no new features, bugs, or behavior changes were introduced.
- Check for improved code quality (reduced complexity, better structure, clearer naming).
- Verify migration notes are complete if public APIs changed.

Gate

Code Review is a mandatory gate. No Critical or Major findings may remain unresolved.

---

## Step 6

Testing

Role

QA

Output

Test Report

Contract

contracts/test-report.md

Action

- Run full regression suite.
- Verify no behavior changes in affected modules.
- Verify migration paths work (if APIs changed).
- Spot-check edge cases that the refactor touched.

Gate

Testing is a mandatory gate. All existing ACs must continue to pass. QA provides a Go / No-Go recommendation.

---

## Step 7

Release

Role

Documentation Engineer

Output

Release Note + CHANGELOG update

Contract

contracts/release.md

Action

- Update CHANGELOG under "Changed" with refactor scope.
- Reference the refactor proposal.
- Document any migration notes.
- If the refactor is internal (no user-facing impact), a lightweight note is sufficient.

Gate

Final Audit: verify all upstream gates passed, no behavioral changes introduced, CHANGELOG updated.

---

## Quality Gates Summary

| Gate | Step | Enforced By | Pass Condition |
|------|:---:|-------------|----------------|
| Architecture Review | 2 | Architect | Proposal approved, no scope creep |
| Code Review | 5 | Reviewer | No Critical/Major findings, behavior preserved |
| Testing | 6 | QA | Full regression pass, no behavior changes |
| Final Audit | 7 | Documentation Engineer | All gates passed, CHANGELOG updated |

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

- workflows/feature.md (full development workflow — use if refactor is part of a feature)
- workflows/bug-fix.md (bug fix workflow — use if refactor is motivated by a bug)
