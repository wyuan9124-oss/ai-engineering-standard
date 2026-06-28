# AES Roadmap Detail — v0.5.0

Version: 0.5.0
Status: Active

---

# Purpose

This document provides a sprint-level breakdown of the v0.5.0 release goals.

It supplements [ROADMAP.md](../ROADMAP.md) with execution-level detail: sprint goals, task breakdown, dependencies, and acceptance criteria.

---

# v0.5.0 Overview

| Field | Value |
|-------|-------|
| Theme | Memory & Orchestration Foundation |
| Type | MINOR |
| Status | In Progress |
| Dependencies | v0.4.0 validation evidence ✅ |

---

# Sprint Plan

## Sprint 1: Foundation Documents (Current)

**Goal:** Create the foundational documents that enable structured decision-making and release management.

### Goals

| ID | Goal | Status | Files |
|----|------|--------|-------|
| 1.1 | ADR (Architecture Decision Record) template and workflow | ✅ Complete | `.ai/docs/DECISIONS.md`, `DECISIONS.md` |
| 1.2 | RELEASE_STRATEGY.md — formalized release process | ✅ Complete | `RELEASE_STRATEGY.md` |
| 1.3 | ROADMAP_DETAIL.md — detailed sprint-level roadmap | ✅ Complete | `ROADMAP_DETAIL.md` |

**Acceptance Criteria:**
- ADR template is documented with minimum 5 entries covering past decisions ✅
- RELEASE_STRATEGY.md defines version numbering, release process, and checklist ✅
- ROADMAP_DETAIL.md breaks v0.5.0 into concrete sprints with ACs ✅

---

## Sprint 2: Task Contract Upgrade ✅ (Complete)

**Goal:** Upgrade the Task Contract and Template to the same quality level as PRD and Architecture Contracts.

**Motivation:** Validation finding P0 — the Task Contract was not used in password-reset validation because it was still at v0.1.0 quality.

| ID | Goal | Dependencies |
|----|------|--------------|
| 2.1 | Upgrade contracts/task.md (v0.1.0 → v0.5.0) | Sprint 1 completion |
| 2.2 | Upgrade templates/task.md (align with new contract) | 2.1 |
| 2.3 | Update Feature Workflow to reference new Task Contract | 2.2 |

**Acceptance Criteria:**
- ✅ Task Contract has 14 required sections with Must Include / Must NOT Include rules
- ✅ Task Template provides clear placeholder structure matching contract
- ✅ Feature Workflow Step 5 references Task Contract with Handoff Checklist and Quality Gates
- ⏳ Validation: pending (will be done in next full feature validation)

---

## Sprint 3: Cross-Feature Security & Checklist Hardening ✅ (Complete)

**Goal:** Address validation findings P0 and P1 from the password-reset validation.

**Motivation:**
- P0: Add "Cross-Feature Security Check" to Security Engineer role (SEC missed rate limiting integration from login-feature)
- P1: Add "Structured logging check" to Developer Implementation Checklist

| ID | Goal | Dependencies |
|----|------|--------------|
| 3.1 | Update Security Engineer role with cross-feature security check requirement | Sprint 1 |
| 3.2 | Update Developer Implementation Checklist with structured logging verification | Sprint 1 |
| 3.3 | Update Backend Developer role to reference new checklist items | 3.2 |

**Acceptance Criteria:**
- ✅ Security Engineer role document has explicit "Cross-Feature Security Review" section with Responsibilities, checklist, and gate items
- ✅ Developer checklist includes "All logging uses structured logger, not console.log()" in both Backend Developer role and Task Contract
- Both changes validated in a feature that shares context with existing code

---

## Sprint 4: Workflow Formalization ✅ (Complete)

**Goal:** Formalize Bug Fix, Refactor, and Hotfix workflows from playbook status to formal workflow definitions.

**Motivation:** Only the Feature workflow is currently formalized. Bug Fix and Refactor workflows are playbooks only (text guides, not process definitions).

| ID | Goal | Dependencies |
|----|------|--------------|
| 4.1 | Define Bug Fix Workflow (formal contracts + templates) | Sprint 2 |
| 4.2 | Define Refactor Workflow | Sprint 2 |
| 4.3 | Define Hotfix Workflow (fast-track variant) | 4.1 |

**Acceptance Criteria:**
- ✅ Each workflow has its own file in `.ai/workflows/` (bug-fix.md, refactor.md, hotfix.md)
- ✅ Each workflow references applicable roles and contracts
- ✅ Hotfix workflow includes expedited process: single reviewer, abbreviated security, focused testing, post-mortem requirement

---

## Sprint 5: Memory & Multi-Agent ✅ (Complete)

**Goal:** Introduce structured memory system and multi-agent orchestration protocol.

**Motivation:** AES currently has no mechanism for persisting context between sessions or coordinating multiple AI agents working on the same project.

| ID | Goal | Dependencies |
|----|------|--------------|
| 5.1 | MEMORY.md — structured memory system (one fact per file + frontmatter) | Sprint 1 |
| 5.2 | Multi-Agent orchestration protocol (parallel dispatch + merge safety) | 5.1 |
| 5.3 | Cross-model validation protocol | 5.2 |

**Acceptance Criteria:**
- ✅ MEMORY.md defines fact file format, frontmatter schema, directory structure, lifecycle, and AI agent workflow
- ✅ Orchestration protocol defines dispatch rules, parallel/sequential modes, conflict detection, merge strategy, and safety rules
- ✅ Cross-model validation protocol defines 2 scenarios (Same Feature + Full Workflow) with comparison criteria and report format

---

# Dependency Map

```
Sprint 1 (Foundation Docs) ✅
    ↓
Sprint 2 (Task Contract) ✅
    ↓
Sprint 3 (Security Hardening) ✅
    ↓
Sprint 4 (Workflow Formalization) ✅
    ↓
Sprint 5 (Memory & Multi-Agent) ✅
    ↓
v0.5.0 Release ←── All 5 sprints complete. Validation pending.
```

---

# Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|:---:|:---:|-----------|
| Task Contract upgrade overscoped | Medium | High | Limit to v0.4.0 contract style. No new innovations. |
| Multi-agent protocol too abstract without real projects | High | Medium | Validate with a 2-agent project before finalizing. |
| Workflow formalization duplicates playbook content | Low | Low | Workflows define process + gates; playbooks provide guidance. Distinct purposes. |
| Memory system design adds complexity without clear benefit | Medium | High | Start simple: one fact per file. No database. No vector store. |

---

# Release Criteria

v0.5.0 is complete when:

- [ ] Sprint 1 deliverables are complete ✅
- [x] Sprint 2 deliverables are complete (Task Contract upgrade)
- [x] Sprint 3 deliverables are complete (Security hardening)
- [x] Sprint 4 deliverables are complete (Bug Fix, Refactor, Hotfix workflows)
- [x] Sprint 5 deliverables are complete (Memory + Multi-Agent)
- [ ] At least one validation project exercises the new capabilities
- [x] All release checklist items from RELEASE_STRATEGY.md are fulfilled (VERSION, CHANGELOG, ROADMAP, AI-HANDOFF all updated)

---

`ROADMAP_DETAIL.md` is part of the AES documentation framework.






---

# v0.6.0 — Automation & Verification

| Field | Value |
|-------|-------|
| Theme | Move from manual compliance checking to automated enforcement |
| Type | MINOR |
| Status | In Progress |
| Dependencies | v0.5.0 memory layer ✅ |

---

# Sprint Plan

## Sprint 1: Contract JSON Schema ✅ (Complete)

**Goal:** Create machine-readable JSON Schema definitions for core contracts.

| ID | Goal | Status |
|----|------|--------|
| 1.1 | Create PRD JSON Schema (15 sections) | ✅ Complete |
| 1.2 | Create Task JSON Schema (14 sections) | ✅ Complete |
| 1.3 | Create Architecture JSON Schema (14 sections) | ✅ Complete |

**Acceptance Criteria:**
- ✅ Each schema defines required sections, field types, allowed values, must-not-include patterns
- ✅ Schemas are in `.ai/schemas/` directory
- ✅ AI agents can use schemas for automated compliance checking

---

## Sprint 2: Cross-Harness Review ✅ (Complete)

**Goal:** Define protocol for two AI models to independently review the same code.

| ID | Goal | Status |
|----|------|--------|
| 2.1 | Define Cross-Harness Review protocol | ✅ Complete |
| 2.2 | Update Reviewer role to reference cross-harness | ✅ Complete |

**Acceptance Criteria:**
- ✅ Protocol defines model selection, execution flow, comparison criteria, verdict rules
- ✅ Report format for merged findings defined
- ✅ Integrated as optional enhancement to Feature Workflow Step 7

---

## Sprint 3: Pre-commit Hooks ✅ (Complete)

**Goal:** Implement pre-commit hooks for basic Rules compliance.

**Candidate Goals:**
- ✅ Pre-commit hook created (.githooks/pre-commit) with 5 checks (naming, size, console.log, secrets, TODO)
- ✅ Documentation (.ai/docs/pre-commit-hooks.md) with setup guide, customization, and bypass instructions
- ⏳ Hook supports custom checks; linting/formatting is project-specific

---

## Sprint 4: CI Integration ✅ (Complete)

**Goal:** Design CI integration for automated Quality Gates.

**Candidate Goals:**
- ✅ GitHub Actions workflow (.ai/ci/github-actions.yml) with 4 jobs: contract compliance, pre-commit checks, tests, validation report
- ✅ Pre-commit checks run in CI via pwsh. Contract validation uses grep-based section presence check.
- ✅ Validation report generated as Markdown artifact with pass/fail per gate

---

# Release Criteria

v0.6.0 is complete when:

- [x] Sprint 1 deliverables are complete ✅
- [x] Sprint 2 deliverables are complete ✅
- [x] Sprint 3 deliverables are complete (Pre-commit hooks)
- [x] Sprint 4 deliverables are complete (CI integration)
- [x] At least one validation project exercises JSON Schema validation — sandbox/schema-validation/ (15/15 PRD, 14/14 Task, 14/14 Architecture all pass)
- [x] All release checklist items from RELEASE_STRATEGY.md are fulfilled (VERSION, CHANGELOG, ROADMAP, AI-HANDOFF all updated)




---

# v0.7.0 — Skills & Production Bridge

| Field | Value |
|-------|-------|
| Theme | Populate Tier 3 Skills, align remaining contracts, reach v1.0.0 readiness |
| Type | MINOR |
| Status | Active Development |
| Dependencies | v0.6.0 automation layer ✅ |

---

# Sprint Plan

## Sprint 1: Tier 3 Skills System ✅ (Complete)

**Goal:** Define Skill format and create first Skills.

| ID | Goal | Status |
|----|------|--------|
| 1.1 | Define Skill format (frontmatter + body structure) | ✅ Complete |
| 1.2 | Create SKILL-001 (project-bootstrap) | ✅ Complete |
| 1.3 | Create SKILL-002 (nodejs-backend) | ✅ Complete |
| 1.4 | Create SKILL-003 (validation-runner) | ✅ Complete |
| 1.5 | Update rule-priority.md with Tier 3 Skills section | ✅ Complete |

**Acceptance Criteria:**
- ✅ 3 Skills created in `.ai/skills/` with frontmatter and body content
- ✅ rule-priority.md references Tier 3 Skills with format, loading mechanism, and priority

## Sprint 2: Contract Alignment ✅ (Complete)

**Goal:** Upgrade remaining contracts to v0.5.0+ format.

| ID | Goal |
|----|------|
| 2.1 | Upgrade contracts/review.md to v0.5.0 |
| 2.2 | Upgrade contracts/test-report.md to v0.5.0 |

## Sprint 3: Cross-Model Validation Execution ✅ (Complete)

**Goal:** Execute Cross-Model Validation Protocol with 2+ AI models.

| ID | Goal |
|----|------|
| 3.1 | Run Cross-Model Validation Protocol with 2 different AI models |
| 3.2 | Document results in validation report |

## Sprint 4: Third Validation Project ✅ (Complete)

**Goal:** Build a complete project with AES to reach v1.0.0 project count requirement.

| ID | Goal |
|----|------|
| 4.1 | Select and scope a real project |
| 4.2 | Run full Feature Workflow end-to-end |
| 4.3 | Document validation results |





---

# v0.8.0 — Multi-Tech-Stack Validation

| Field | Value |
|-------|-------|
| Theme | Validate AES with Python tech stack |
| Type | MINOR |
| Status | Released |
| Dependencies | v0.7.0 ✅ |

**Goal:** Create a Python project following AES Feature Workflow to validate multi-tech-stack support.

**Deliverables:**
- sandbox/python-todo/ — Python Todo CLI with PRD, Architecture, Task, and pytest tests
- Validation report confirming AES contracts work for Python without modification
- v1.0.0 readiness: 5/6 criteria met
