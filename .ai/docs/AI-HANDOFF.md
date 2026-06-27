# AI HANDOFF

Version: v0.3.0
Status: Foundation Hardening Release

---

# Purpose

This document enables any AI agent to immediately continue work on AES
without requiring access to previous conversations.

This file is the operational handoff between AI systems.

If there is any conflict between chat history and repository documents,
the repository is the source of truth.

---

# Project

Name

AI Engineering Standard (AES)

Mission

Build a model-agnostic AI-native software engineering framework.

AES is not a prompt collection.

AES is an engineering standard.

---

# Current Version

Current Release

v0.3.0

Previous Release

v0.2.0

Next Release

v0.4.0

Release Theme

Foundation Hardening — completed.

---

# What Changed in v0.3.0

1. **Constitution** upgraded: Draft → Active. Added Principle 11 (Appropriate Detail) and Principle 12 (Traceability).

2. **PRD Contract** rewritten: 15 detailed sections with Purpose, Must Include, Must NOT Include, and Format for each. Added Handoff Checklist and Quality Gates (PM Self Review → Architect Review → Stakeholder Approval).

3. **PRD Template** rewritten: aligned with upgraded contract. Added Document Information, Functional Requirements, Business Rules, Non-Functional Requirements, Assumptions, Open Questions, Handoff Checklist.

4. **PM Role** upgraded: added explicit boundary violations table (bcrypt, Argon2, TLS, etc. are Architecture decisions). Added PM Self Review as mandatory gate. Added "when in doubt, flag as Open Question" rule.

5. **Feature Workflow** upgraded: inserted Step 3 (PM Self Review) as a mandatory gate between PRD Creation and Architecture Design. Renumbered steps 4-9.

6. **Release Engineering** introduced: contracts/release.md defined. Release playbook created.

7. **Playbooks** filled: all 6 playbooks now have baseline content (new-project, new-feature, fix-bug, code-review, release, learning).

8. **ROADMAP.md** created with release history and plans through v1.0.0.

---

# Current Sprint

Sprint

v0.3.0 Release

Objective

Complete the Foundation Hardening Release.

Status

**Completed.** All planned deliverables are done. Awaiting validation with a real feature.

---

# Project Principles

Always follow Constitution.md.

Especially:

- No Silent Assumptions
- Role Separation
- Validation Driven Evolution
- Model Agnostic Design
- Appropriate Detail
- Traceability

These principles are mandatory.

---

# Repository Structure

```
.ai/
    contracts/
        prd.md          (v0.3.0 — detailed section requirements)
        architecture.md (v0.1.0)
        task.md         (v0.1.0)
        review.md       (v0.1.0 — stub)
        test-report.md  (v0.1.0 — stub)
        release.md      (v0.3.0 — new)
    templates/
        prd.md          (v0.3.0 — aligned with contract)
        architecture.md (v0.1.0)
        task.md         (v0.1.0)
    roles/
        product-manager.md  (v0.3.0 — boundary clarification + self-review)
        architect.md        (v0.1.0)
        backend-developer.md(v0.1.0)
    workflows/
        feature.md      (v0.3.0 — PM Self Review step added)
    playbooks/
        new-project.md  (v0.3.0 — baseline content)
        new-feature.md  (v0.3.0 — baseline content)
        fix-bug.md      (v0.3.0 — baseline content)
        code-review.md  (v0.3.0 — baseline content)
        release.md      (v0.3.0 — baseline content)
        learning.md     (v0.3.0 — baseline content)
    docs/
        Constitution.md (v0.3.0 — Active, 12 principles)
        Architecture.md (v0.1.0)
        AI-HANDOFF.md   (v0.3.0)
sandbox/
    login-feature/      (v0.2.0 validation project)
validation/
    login-feature-report.md
    AES-Change-Log.md
VERSION
CHANGELOG.md
ROADMAP.md
PROJECT_CONTEXT.md
README.md
```

---

# Current Workflow

```
Requirement
    ↓
Product Manager (PRD Creation)
    ↓
PM Self Review ← NEW in v0.3.0 (mandatory gate)
    ↓
Architect (Architecture Design)
    ↓
Architect (Task Breakdown)
    ↓
Developer (Implementation)
    ↓
Reviewer (Code Review)
    ↓
QA (Testing)
    ↓
Documentation Engineer (Release)
```

---

# Completed Milestones

✓ AES initial repository (v0.2.0)

✓ Constitution (v0.2.0 → v0.3.0 Active)

✓ Architecture definition

✓ Product Manager Role (v0.3.0 — boundary clarification)

✓ Architect Role

✓ Backend Developer Role

✓ All Contracts defined (PRD, Architecture, Task, Review, Test Report, Release)

✓ All Templates defined (PRD, Architecture, Task)

✓ Feature Workflow (v0.3.0 — with PM Self Review)

✓ First Login Feature Validation (v0.2.0)

✓ Release Engineering Standards (v0.3.0)

✓ Playbooks filled (v0.3.0)

✓ ROADMAP created (v0.3.0)

---

# First Validation Summary

Feature

User Login (Email + Password)

Validation Result

Successful

Main Findings (from v0.2.0 validation):

1. PRD Contract required more structure → Addressed in v0.3.0
2. PM role should not define technical solutions → Addressed in v0.3.0
3. Workflow needs PM Self Review → Addressed in v0.3.0
4. Release Engineering should become part of AES → Addressed in v0.3.0

---

# Known Gaps (as of v0.3.0)

These are known limitations that should be addressed in future releases:

1. **contracts/review.md** and **contracts/test-report.md** are still stubs — need proper contract definitions.
2. **Reviewer, QA, Documentation Engineer** roles are referenced in workflows but have no role definition files.
3. **Rules layer** (Coding Standards, Git Standards, Testing Standards, Security Standards) is referenced but not yet defined.
4. **Architecture Contract** and **Architecture Template** were not upgraded in v0.3.0 — they were lower priority than PRD improvements.
5. **v0.3.0 has not been validated** with a real feature yet — this is the immediate next step.

---

# Known Constraints

Developer background

HR / Recruiting

Programming experience

Beginner

Requirement

AES should explain engineering concepts clearly.

Avoid unnecessary complexity.

---

# AI Collaboration Rules

When making changes:

Never redesign AES.

Always evolve AES.

Changes must be:

- justified
- validated
- documented

Every proposal must explain:

Why

Evidence

Impact

Migration

---

# Files To Read First

Read in this order:

1. PROJECT_CONTEXT.md
2. Constitution.md
3. Architecture.md
4. ROADMAP.md
5. Current Role (as assigned)
6. Current Contract (as assigned)
7. Current Workflow (as assigned)

---

# Current Blockers

None

---

# Immediate Next Task

Validate v0.3.0 by running a new feature through the upgraded workflow.

Suggested: a simple feature (e.g. "User Registration" or "Password Reset") to test:

- New PRD Contract compliance
- PM Self Review gate effectiveness
- Release contract usage

---

# Handoff Complete
