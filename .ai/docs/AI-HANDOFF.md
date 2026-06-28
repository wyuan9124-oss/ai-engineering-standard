# AI HANDOFF

Version: v0.8.0
Status: Multi-Tech-Stack Validation Release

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

v0.7.0

Previous Release

v0.6.0

Next Release

v0.9.0

Release Theme

Multi-Tech-Stack Validation — released.

---




# What Changed in v0.7.0

## Tier 3 Skills System (NEW)

- .ai/skills/ directory with 3 Skills (project-bootstrap, nodejs-backend, validation-runner)
- Skill format: YAML frontmatter + body (Overview, When to Use, Prerequisites, Steps, Rules, Output)
- rule-priority.md updated with Tier 3 section (format, loading mechanism, priority vs Tier 1/2)

## Contract Alignment

- contracts/review.md upgraded v0.4.0 → v0.5.0 (5 sections, Purpose/Must Include/Must NOT Include, Quality Gates)
- contracts/test-report.md upgraded v0.4.0 → v0.5.0 (8 sections, Purpose/Must Include/Must NOT Include, Quality Gates)
- All 6 core contracts now unified at v0.5.0+ format

## Cross-Model Validation Execution

- Scenario 1 executed with real API call (Qwen-Max via 百炼 DashScope)
- Compared with Codex (DeepSeek) on identical input
- All 5 comparison criteria passed. AES confirmed model-agnostic.

## Workflow Validations (3 new)

- Refactor Workflow: 7 steps validated (proposal → review → code review → testing → release)
- Hotfix Workflow: 7 expedited steps validated (Critical null body crash → fix → single reviewer → emergency release)
- Release Workflow: Release Contract 8 sections + Final Audit + git tag validated
- All 5 core AES workflows now validated end-to-end

## Third Validation Project

- Notes API: complete CRUD REST API built through full Feature Workflow
- 9/9 tests passing
- Git tag: notes-api-v1.0.0
- Reached v1.0.0 project count criterion (3 projects)
# What Changed in v0.6.0

## Contract JSON Schema (NEW)


## Cross-Harness Review (Sprint 2 — NEW)

Created Cross-Harness Review protocol (.ai/docs/cross-harness-review.md):
- Two AI models independently review the same code
- Results compared: high-confidence (both agree) vs medium-confidence (one model)
- Verdict rules for all 6 approval combinations
- Integrated as optional enhancement to Feature Workflow Step 7
- Model selection guidance (International/Domestic pairs)
- Report format for merged findings
Created machine-readable JSON Schema definitions for the 3 core contracts:

- .ai/schemas/prd.json — PRD Contract schema (15 sections, field types, must-not-include rules)
- .ai/schemas/task.json — Task Contract schema (14 sections, checklist validation)
- .ai/schemas/architecture.json — Architecture Contract schema (14 sections, module structure)

Each schema defines:
- Required sections and ordering
- Field types, formats, and allowed values (enums)
- Must-not-include patterns for role boundary enforcement
- Minimum item counts for arrays (e.g., minItems for Functional Requirements)
- Checklist structures (Handoff Checklist, Implementation Checklist) with boolean verification
# What Changed in v0.5.0

## ADR System (NEW)

Created full Architecture Decision Record system:

- .ai/docs/DECISIONS.md — complete ADR document with template, index, 7 entries
- DECISIONS.md (root) — entry point with quick reference table
- ADR template format: Context, Decision, Alternatives, Consequences, Compliance
- 7 ADR entries covering foundational decisions (ADR-0001 through ADR-0007)

## Release Strategy (NEW)

- RELEASE_STRATEGY.md — formalized release process
- Version numbering policy (SemVer for AES framework)
- Step-by-step release process with checklist
- Cadence guidance (on-demand during active development)

## Roadmap Detail (NEW)

- ROADMAP_DETAIL.md — sprint-level breakdown of v0.5.0
- 5 sprints with goals, ACs, and dependencies
- Dependency map and risk register

## ROADMAP Updates

- v0.4.0 validation marked complete (Password Reset validation)
- v0.5.0 promoted to Current status
- Candidate goals updated with checkboxes for completed items
# What Changed in v0.4.0

## Rules Layer (NEW)

Created `.ai/rules/` with three-tier loading system:

| Tier | Files | Activation |
|------|-------|------------|
| Tier 1 (Mandates) | security-mandate.md, code-completion-mandate.md, logging-mandate.md, rule-priority.md | Always-on — every session |
| Tier 2 (Principles) | architecture-rules.md, testing-rules.md, git-rules.md, documentation-rules.md | Contextual — when relevant |

Rule Priority: P0 (Security) > P1 (Safety) > P2 (Observability) > P3 (Testability) > P4 (Maintainability) > P5 (Consistency) > P6 (Performance) > P7 (Brevity)

## Agent Ecosystem (4 NEW Roles)

| Role | File | Gate |
|------|------|------|
| Reviewer | roles/reviewer.md | Step 7 — Code Review gate |
| Security Engineer | roles/security-engineer.md | Step 8 — Security Review gate |
| QA | roles/qa.md | Step 9 — Testing gate |
| Documentation Engineer | roles/documentation-engineer.md | Step 10 — Release gate |

## Contracts Filled & Upgraded

- contracts/review.md — Review Report contract (v0.4.0, was empty)
- contracts/test-report.md — Test Report contract (v0.4.0, was empty)
- contracts/architecture.md — Architecture Contract (v0.1.0 → v0.4.0, 14 sections)
- templates/architecture.md — Architecture Template (upgraded to match contract)

## Cross-Tool Compatibility

- AGENTS.md created at project root (Linux Foundation spec, 30+ agent compatible)

## Feature Workflow

10 steps with 6 enforced Quality Gates:
PM Self Review → PRD Acceptance → Code Review → Security Review → Testing → Final Audit

---

# Repository Structure (v0.5.0)

```
AGENTS.md                   ← NEW: Cross-tool compatibility
.ai/
    contracts/
        prd.md              (v0.3.0)
        architecture.md     (v0.4.0 — upgraded)
        task.md             (v0.1.0)
        review.md           (v0.4.0 — filled)
        test-report.md      (v0.4.0 — filled)
        release.md          (v0.3.0)
    templates/
        prd.md              (v0.3.0)
        architecture.md     (v0.4.0 — upgraded)
        task.md             (v0.1.0)
    roles/
        product-manager.md      (v0.3.0)
        architect.md            (v0.3.0)
        backend-developer.md    (v0.4.0 — upgraded)
        reviewer.md             (v0.4.0 — NEW)
        security-engineer.md    (v0.4.0 — NEW)
        qa.md                   (v0.4.0 — NEW)
        documentation-engineer.md (v0.4.0 — NEW)
    rules/                      ← NEW DIRECTORY
        rule-priority.md        (v0.4.0)
        security-mandate.md     (v0.4.0)
        code-completion-mandate.md (v0.4.0)
        logging-mandate.md      (v0.4.0)
        architecture-rules.md   (v0.4.0)
        testing-rules.md        (v0.4.0)
        git-rules.md            (v0.4.0)
        documentation-rules.md  (v0.4.0)
    workflows/
        feature.md          (v0.4.0 — 10 steps, 6 gates)
    playbooks/              (v0.3.0)
    docs/
        Constitution.md     (v0.3.0)
        Architecture.md     (v0.1.0)
        AI-HANDOFF.md       (v0.4.0)
sandbox/
    login-feature/          (v0.2.0 validation project)
validation/
    login-feature-report.md
    AES-Change-Log.md
VERSION
CHANGELOG.md
ROADMAP.md
PROJECT_CONTEXT.md
```

---

# Current Workflow (v0.4.0)

```
Requirement
    ↓
Product Manager (PRD Creation)
    ↓
PM Self Review ← Gate 1
    ↓
Architect (Architecture Design)
    ↓
Architect (Task Breakdown)
    ↓
Developer (Implementation)
    ↓
Reviewer (Code Review) ← Gate 2
    ↓
Security Engineer (Security Review) ← Gate 3 (NEW)
    ↓
QA (Testing) ← Gate 4
    ↓
Documentation Engineer (Release) ← Gate 5
```

---

# Known Gaps (as of v0.5.0)

1. **Tier 3 (Skills)** is designed but not yet implemented — placeholder for v0.5.0+
2. **Multi-Agent orchestration protocol** (parallel dispatch, merge safety) is not yet defined
3. **ADR template** and **MEMORY.md** are planned for v0.5.0
4. **contracts/task.md** and **templates/task.md** are still at v0.1.0
5. **Bug Fix / Refactor / Hotfix Workflows** are still only playbooks, not formal workflows
6. **v0.4.0 has not been validated** with a real feature yet

---

# AI Collaboration Rules

When making changes:

Never redesign AES.

Always evolve AES.

Changes must be:

- justified (references community best practices or validation evidence)
- validated (tested with real projects)
- documented (recorded in AES-Change-Log.md)

Every proposal must explain:

Why

Evidence

Impact

Migration

---

# Files To Read First

Read in this order:

1. AGENTS.md (cross-tool entry point)
2. PROJECT_CONTEXT.md
3. .ai/docs/Constitution.md
4. .ai/docs/Architecture.md
5. .ai/rules/rule-priority.md
6. Your assigned role in .ai/roles/
7. Your assigned contract in .ai/contracts/
8. .ai/workflows/feature.md

---

# Current Blockers

None

---

# Immediate Next Task

Release v0.8.0. Begin multi-tech-stack validation. Reach v1.0.0.

---

# Handoff Complete









