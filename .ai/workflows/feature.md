# Feature Workflow

Version: 0.4.0

---

## Goal

Define the standard workflow for implementing a new feature.

---

## Step 1

Requirement Received

Output

Requirement

---

## Step 2

Requirement Analysis

Role

Product Manager

Output

PRD (Draft)

Contract

contracts/prd.md

Template

templates/prd.md

---

## Step 3

PM Self Review

Role

Product Manager

Output

PRD (Reviewed)

Action

Complete the Handoff Checklist defined in contracts/prd.md.

Verify no technical implementation details are present.

Resolve all Open Questions or convert to documented Assumptions.

Gate

PRD must pass self-review before proceeding to Architecture.

---

## Step 4

Architecture Design

Role

Architect

Output

Architecture

Contract

contracts/architecture.md

Template

templates/architecture.md

---

## Step 5

Task Breakdown

Role

Architect

Output

Task List (one .md file per task)

Contract

contracts/task.md (v0.5.0)

Template

templates/task.md (v0.5.0)

Action

Break down the Architecture into individual, dependency-ordered tasks.

Each task must follow the Task Contract with all 14 required sections.

Assign each task:
- Task ID (TASK-NNN)
- Priority based on dependency graph
- Complexity estimate (XS / S / M / L / XL)
- Dependencies referencing other task IDs

Complete the Handoff Checklist defined in contracts/task.md before assigning tasks to Developers.

Gate

Architect Self Review: Architect verifies the Handoff Checklist before any task is assigned to a Developer.

All tasks must be dependency-ordered with no circular dependencies.

---

## Step 6

Implementation

Role

Developer

Output

Source Code

Rules

All Tier 1 Mandates apply. Tier 2 Principles apply contextually.

---

## Step 7

Code Review

Role

Reviewer

Output

Review Report

Contract

contracts/review.md

Rules

All Tier 1 Mandates apply. Tier 2 Principles apply contextually.

---

## Step 8

Security Review

Role

Security Engineer

Output

Security Review Report

Contract

contracts/review.md (security-focused)

Rules

rules/security-mandate.md (P0 — mandatory compliance)

Gate

Security review is a mandatory gate. No Critical or High findings may remain unresolved. Implementation must return to Developer for fixes if security issues are found.

---

## Step 9

Testing

Role

QA

Output

Test Report

Contract

contracts/test-report.md

Gate

Testing is a mandatory gate. No Blocker or Critical defects may remain unresolved. QA provides a Go / No-Go / Go with Conditions recommendation.

---

## Step 10

Release

Role

Documentation Engineer

Output

Release Note + VERSION + CHANGELOG + Git Tag

Contract

contracts/release.md

Gate

Final Audit Checklist must be fully checked before release is published.

---

## End

Feature Completed

---

## Quality Gates Summary

| Gate | Step | Enforced By | Pass Condition |
|------|:---:|-------------|----------------|
| PM Self Review | 3 | Product Manager | Handoff Checklist complete |
| PRD Acceptance | 4 | Architect | PRD Contract compliant |
| Code Review | 7 | Reviewer | No Critical/Major findings unresolved |
| Security Review | 8 | Security Engineer | Security Mandate compliant, no Critical/High findings |
| Testing | 9 | QA | All ACs pass, no Blocker/Critical defects |
| Final Audit | 10 | Documentation Engineer | All upstream gates passed, artifacts complete |

---

## Rules Integration

All roles must comply with AES Rules according to the three-tier loading system defined in rules/rule-priority.md:

| Tier | Activation | Applies To |
|------|------------|------------|
| **Tier 1 (Mandates)** | Always-On — every session | All roles, all steps |
| **Tier 2 (Principles)** | Contextual — when relevant | Role-specific |
| **Tier 3 (Skills)** | On-Demand — loaded by path or reference | Future extension |

