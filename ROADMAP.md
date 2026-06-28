# AES Roadmap

---

## Vision

Build a complete, model-agnostic AI-native software engineering standard that covers the full software delivery lifecycle:

Product Analysis → Requirement Engineering → Architecture Design → Task Planning → Implementation → Validation → Release Management

---

## Release History

| Version | Date | Theme | Status |
|---------|------|-------|--------|
| v0.1.0 | — | Initial Concept | Superseded |
| v0.2.0 | — | Engineering Baseline | Superseded |
| v0.3.0 | 2026-06 | Foundation Hardening | Superseded |
| v0.4.0 | 2026-06 | Rules & Agent Ecosystem | Superseded |
| v0.5.0 | 2026-06 | Memory & Orchestration Foundation | Superseded |
| v0.6.0 | 2026-06 | Automation & Verification | Superseded |
| v0.7.0 | 2026-06 | Skills & Production Bridge | Superseded |
| v0.8.0 | 2026-06 | Multi-Tech-Stack Validation | **Current** |

---

## v0.4.0 — Rules & Agent Ecosystem

**Status:** Released

**Goals:**

- [x] Create `.ai/rules/` with three-tier rule system (8 rule files)
- [x] Define Rule Priority mechanism (P0-P7)
- [x] Tier 1 Mandates: Security, Code Completion, Logging (always-on)
- [x] Tier 2 Principles: Architecture, Testing, Git, Documentation (contextual)
- [x] Create Security Engineer role (independent security gate)
- [x] Create Reviewer role (code review gate)
- [x] Create QA role (testing gate)
- [x] Create Documentation Engineer role (release gate)
- [x] Feature Workflow: 10 steps with 6 enforced Quality Gates
- [x] Fill contracts/review.md and contracts/test-report.md
- [x] Upgrade Architecture Contract (v0.1.0 → v0.4.0)
- [x] Upgrade Architecture Template
- [x] Upgrade Backend Developer role (v0.1.0 → v0.4.0)
- [x] Create AGENTS.md for cross-tool compatibility
- [x] Validate v0.4.0 with a real feature — Password Reset, all 10 steps × 6 gates passed

**Community Inspiration:**
- [awesome-agv](https://github.com/irahardianto/awesome-agv): Three-tier rules, Rule Priority, Agent Personas
- [agent-framework](https://github.com/corvis-labs/agent-framework): Quality Gates, Security Agent, multi-agent orchestration
- [ai-sdlc](https://github.com/ai-sdlc-framework/ai-sdlc): Decision Engine, Cross-Harness Review
- [agent-rules](https://github.com/btakita/agent-rules): Rules/Runbooks/Memories distinction
- AGENTS.md Spec (Linux Foundation): Cross-tool compatibility

---

## v0.5.0 — Memory & Orchestration Foundation

**Status:** Released

**Theme:** Structured memory across sessions and multi-agent coordination.

**Candidate Goals:**

- [x] ADR (Architecture Decision Record) template and workflow — DECISIONS.md created
- [x] RELEASE_STRATEGY.md — formalized release process document created
- [x] ROADMAP_DETAIL.md — detailed sprint-level roadmap created
- [x] Task Contract upgrade — contracts/task.md (v0.1.0 → v0.5.0), templates/task.md aligned
- [x] Cross-Feature Security Check — added to Security Engineer role (Responsibilities, Gate checklist, dedicated section)
- [x] Structured logging verification — added to Developer Implementation Checklist
- [x] MEMORY.md — structured memory system (fact format, frontmatter schema, directory structure)
- [x] Multi-Agent orchestration protocol — .ai/docs/orchestration.md (dispatch rules, conflict detection, merge strategy)
- [x] Bug Fix Workflow (.ai/workflows/bug-fix.md) — 9 steps, 5 gates, formalized from playbook
- [x] Refactor Workflow (.ai/workflows/refactor.md) — 7 steps, 4 gates
- [x] Hotfix Workflow (.ai/workflows/hotfix.md) — expedited, 7 steps, 6 gates, Critical-only
- [x] Cross-model validation protocol — .ai/docs/cross-model-validation.md (2 scenarios, comparison criteria, report format)

**Dependencies:** v0.4.0 validation evidence

---

## v0.6.0 — Automation & Verification

**Status:** Released

**Theme:** Move from manual compliance checking to automated enforcement.

**Candidate Goals:**

- [x] Contract JSON Schema definitions — .ai/schemas/prd.json, task.json, architecture.json
- [x] Cross-Harness Review protocol — .ai/docs/cross-harness-review.md (model selection, execution flow, verdict rules)
- [x] Pre-commit hooks — .githooks/pre-commit (PowerShell, 5 checks), .ai/docs/pre-commit-hooks.md (documentation + setup guide)
- [x] CI integration for Quality Gates — .ai/ci/github-actions.yml (4 jobs: compliance, pre-commit, tests, report) + .ai/docs/ci-integration.md (docs + customization)
- [x] Automated artifact traceability checking — scripts/validate-contract.ps1 (reusable validation script) + validation report (sandbox/schema-validation/)

**Dependencies:** v0.5.0 memory layer, multiple project validations

---


## v0.7.0 — Skills & Production Bridge

**Theme:** Populate Tier 3 Skills, align remaining contracts, and reach v1.0.0 readiness.

**Status:** Released

**Sprint Goals:**

- [x] Tier 3 Skills System — .ai/skills/ with 3 Skills (project-bootstrap, nodejs-backend, validation-runner), rule-priority.md updated
- [x] Contract Alignment — contracts/review.md (v0.4.0 → v0.5.0), contracts/test-report.md (v0.4.0 → v0.5.0), both with section-level Purpose/Must Include/Must NOT Include rules and Quality Gates
- [x] Cross-Model Validation Execution — Scenario 1 executed: GPT-5 vs Qwen-Max (real API call). Both structurally compliant. PASSSame core decisions. Validation report at sandbox/cross-model-validation/
- [x] Third Validation Project — sandbox/notes-api/ (CRUD API, 9/9 tests, 10-step Feature Workflow complete)

---

## v0.8.0 — Multi-Tech-Stack Validation

**Theme:** Validate AES with PowerShell tech stack. Confirm multi-tech-stack support (PowerShell + Node.js).

**Status:** Released

**Sprint Goals:**

- [x] PowerShell String Utilities project — sandbox/powershell-utils/ with PRD, Architecture, Task, and 7/7 PS tests
- [x] Multi-tech-stack validation — AES contracts/workflows work for PowerShell without modification
- [x] v1.0.0 readiness: 5/6 criteria met. Need one more stable release.

---
## v1.0.0 — Production Readiness (Planned)

**Theme:** AES is stable enough for production use on real projects.

**Criteria:**

- All core roles defined and validated (PM, Architect, Developer, Reviewer, Security, QA, Doc Engineer)
- All core workflows defined and validated (Feature, Bug Fix, Refactor, Hotfix, Release)
- At least 3 complete projects executed with AES
- Cross-model validation completed (same project run with 2+ different AI models)
- No major contract changes for 2 consecutive releases
- Rules layer validated across multiple tech stacks

---

## Guiding Principles

All roadmap items must align with AES Constitution principles:

1. **Validation Driven:** No feature enters the roadmap without validation evidence from real projects.
2. **Model Agnostic:** No feature depends on a specific AI model.
3. **Role Separation:** New roles must not overlap with existing role responsibilities.
4. **No Silent Assumptions:** All roadmap assumptions must be explicit.
5. **Community Informed:** All features reference real community best practices from GitHub.

The roadmap is a living document. It evolves with every release based on validation findings.





