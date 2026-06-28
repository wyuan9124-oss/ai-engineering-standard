# Changelog

## v0.8.0 — Multi-Tech-Stack Validation

### Added

- **PowerShell String Utilities Project** — sandbox/python-todo/ with PRD, Architecture, Task (Task Contract v0.5.0), and PowerShell tests (7/7 pass)
- **Multi-Tech-Stack Validation** — AES contracts and workflows validated with Python tech stack
- **Tech stack comparison** — Node.js (Notes API) vs Python (Todo CLI): same contracts, different languages

### Changed

- **ROADMAP.md** — v0.7.0 marked Superseded, v0.8.0 added with multi-tech-stack validation
- **VERSION** — 0.7.0 → 0.8.0

### Fixed

- Python environment not available for test execution (documented in validation report)

---
## v0.7.0 — Skills & Production Bridge

### Added

- **Tier 3 Skills System** — `.ai/skills/` with 3 Skills: project-bootstrap, nodejs-backend, validation-runner. rule-priority.md updated with Skill format, loading mechanism, and priority.
- **Cross-Model Validation Execution** — Scenario 1 executed: DeepSeek (Codex) vs Qwen-Max (百炼 API). Both structurally compliant. Zero decision conflicts.
- **Third Validation Project** — sandbox/notes-api/ (CRUD API, 9/9 tests, 10-step Feature Workflow complete)
- **Refactor Workflow Validation** — sandbox/notes-api-refactor/ (7 steps: proposal → review → implementation → testing → release)
- **Hotfix Workflow Validation** — sandbox/notes-api-refactor/hotfix/ (7 expedited steps: Critical bug → fix → single reviewer → emergency release)
- **Release Workflow Validation** — sandbox/notes-api/release-workflow/ (Release Contract 8 sections, Final Audit, git tag notes-api-v1.0.0)

### Changed

- **contracts/review.md** — upgraded v0.4.0 → v0.5.0 with section-level Purpose, Must Include/Must NOT Include, Quality Gates
- **contracts/test-report.md** — upgraded v0.4.0 → v0.5.0 with 8 sections aligned to PRD format, Section Order enforcement
- **ROADMAP.md** — v0.6.0 marked Superseded, v0.7.0 added, all sprint goals tracked with checkboxes
- **ROADMAP_DETAIL.md** — v0.7.0 sprint plan added (4 sprints)
- **VERSION** — 0.6.0 → 0.7.0

### Fixed

- AI model identity corrected (Codex runs on DeepSeek, not GPT-5) — Cross-Model Validation results recontextualized
- Notes API null body crash (BUG-001, Critical) — body validation middleware added in hotfix

---

## v0.6.0 — Automation & Verification

### Added

- **Contract JSON Schema** — .ai/schemas/prd.json, .ai/schemas/task.json, .ai/schemas/architecture.json
  - Machine-readable contract definitions for automated compliance checking
  - PRD Schema: 15 sections with field types, required patterns, and must-not-include rules
  - Task Schema: 14 sections with priority/complexity enums and checklist validation
  - Architecture Schema: 14 sections with component/module structure validation

- **Cross-Harness Review Protocol** — `.ai/docs/cross-harness-review.md` with model selection, execution flow, comparison criteria, verdict rules, and report format
- **Pre-commit Hooks** — `.githooks/pre-commit` (bash wrapper) + `.githooks/pre-commit.ps1` (PowerShell, 5 checks) + `.ai/docs/pre-commit-hooks.md` (documentation)
- **CI Integration** — `.ai/ci/github-actions.yml` (4-job workflow) + `.ai/docs/ci-integration.md` (documentation)
- **Contract Validation Script** — `scripts/validate-contract.ps1` for automated compliance checking
- **Validation Project** — `sandbox/schema-validation/` — all 3 documents comply (15/15 PRD, 14/14 Task, 14/14 Architecture)
- **Cross-Harness Review reference** — added to Reviewer role
- **Pre-commit hook enabled** — git hooksPath set to .githooks/
### Changed

- **ROADMAP.md** — v0.5.0 marked Superseded, v0.6.0 promoted to Current status
- **VERSION** — 0.5.0 → 0.6.0

---

## v0.5.0 — Memory & Orchestration Foundation

### Added

- **ADR System** — `.ai/docs/DECISIONS.md` + `DECISIONS.md` with template, index, and 7 past ADR entries (ADR-0001 through ADR-0007)
- **RELEASE_STRATEGY.md** — formalized release process document: version numbering, release cadence, step-by-step process, checklist
- **ROADMAP_DETAIL.md** — sprint-level roadmap for v0.5.0 with 5 sprints, dependency map, risk register, and release criteria
- **Task Contract v0.5.0** — contracts/task.md upgraded (v0.1.0 → v0.5.0) with 14 required sections, Must Include/Must NOT Include rules, Implementation Checklist, Handoff Checklist, and Quality Gates
- **Task Template v0.5.0** — templates/task.md rewritten to align with upgraded contract
- **Cross-Feature Security Review** — new section in Security Engineer role for reviewing security capabilities across features (P0 validation finding)
- **Structured Logging Verification** — added to Developer Implementation Checklist and Task Contract (P1 validation finding)
- **Bug Fix Workflow** — `.ai/workflows/bug-fix.md` with 9 steps, 5 Quality Gates, severity-based gate criteria
- **Refactor Workflow** — `.ai/workflows/refactor.md` with 7 steps, 4 Quality Gates, strict no-behavior-change enforcement
- **Hotfix Workflow** — `.ai/workflows/hotfix.md` with expedited 7-step process, single reviewer, abbreviated security, 24h post-mortem requirement
- **MEMORY.md** — structured memory system with YAML frontmatter, 6 fact types, directory structure, lifecycle, and AI agent workflow
- **Multi-Agent Orchestration Protocol** — `.ai/docs/orchestration.md` with dispatch rules, conflict detection, merge strategy, and safety rules
- **Cross-Model Validation Protocol** — `.ai/docs/cross-model-validation.md` with 2 validation scenarios, comparison criteria, and report format
- **Structured Logger** — created for password-reset project as part of validation (sandbox/password-reset/backend/src/logger.ts)

### Changed

- **ROADMAP.md** — v0.4.0 validation marked complete, v0.5.0 promoted to Current status, all candidate goals tracked with checkboxes
- **VERSION** — 0.4.0 → 0.5.0
- **Feature Workflow Step 5** — updated to reference Task Contract v0.5.0 with Handoff Checklist and dependency ordering requirements
- **Security Engineer Role** — added Cross-Feature Security Review section and 2 new gate checklist items
- **Backend Developer Role** — added structured logging check to Implementation Checklist

### Fixed

- ROADMAP.md missing v0.4.0 validation checkbox (was unchecked despite completed Password Reset validation)
- console.log in ConsoleEmailService (SEC-002) — replaced with structured logger in validation project
- Duplicate console.log check in Task Contract Implementation Checklist (merged into single detailed line)

---

## v0.4.0 — Rules & Agent Ecosystem

### Added

- **Rules Layer** (`.ai/rules/`) with three-tier loading system:
  - Tier 1 Mandates (always-on): security-mandate.md, code-completion-mandate.md, logging-mandate.md, rule-priority.md
  - Tier 2 Principles (contextual): architecture-rules.md, testing-rules.md, git-rules.md, documentation-rules.md
  - Rule Priority system: P0 (Security) through P7 (Brevity) with conflict resolution
- **4 New Agent Personas:**
  - Security Engineer (roles/security-engineer.md) — independent security review gate
  - Reviewer (roles/reviewer.md) — code review gate with 6-dimension assessment
  - QA (roles/qa.md) — testing gate with Go/No-Go recommendation
  - Documentation Engineer (roles/documentation-engineer.md) — release gate with final audit
- **AGENTS.md** at project root — cross-tool compatibility (AGENTS.md Spec, 30+ agents)
- **Feature Workflow** upgraded: 10 steps with 6 enforced Quality Gates
- **Security Review** as mandatory gate (Step 8) between Code Review and Testing

### Changed

- **Architecture Contract** (.ai/contracts/architecture.md): v0.1.0 → v0.4.0, expanded from 10 to 14 sections with detailed requirements, Quality Gates, and PRD traceability check
- **Architecture Template** (.ai/templates/architecture.md): rewritten to align with upgraded contract
- **Backend Developer Role** (.ai/roles/backend-developer.md): v0.1.0 → v0.4.0, added Implementation Checklist (Code Completion + Security Self-Check + Testing + Logging), Rules references
- **Review Contract** (.ai/contracts/review.md): filled (was empty stub), now defines finding classification and report structure
- **Test Report Contract** (.ai/contracts/test-report.md): filled (was empty stub), now defines AC verification matrix and defect tracking
- **ROADMAP.md**: updated with community research sources and revised v0.5.0-v1.0.0 plans

### Community Inspiration

v0.4.0 integrates patterns from 5 GitHub community projects:
- [awesome-agv](https://github.com/irahardianto/awesome-agv): Three-tier rules, Rule Priority, Agent Personas
- [agent-framework](https://github.com/corvis-labs/agent-framework): Quality Gates, 5-agent team, slash commands
- [ai-sdlc](https://github.com/ai-sdlc-framework/ai-sdlc): Decision Engine, Cross-Harness Review
- [agent-rules](https://github.com/btakita/agent-rules): Rules/Runbooks/Memories distinction
- AGENTS.md Spec (Linux Foundation): Cross-tool compatibility standard

---

## v0.3.0 — Foundation Hardening Release

### Added

- **Principle 11 (Appropriate Detail)** and **Principle 12 (Traceability)** to Constitution
- **Release Contract** (`contracts/release.md`) with 8 required sections and versioning policy
- **PM Self Review** as mandatory gate in Feature Workflow (Step 3)
- **PM Boundary Violations Table** in PM Role — explicit examples of what PM MUST NOT do
- **Quality Gates** in PRD Contract (PM Self Review → Architect Review → Stakeholder Approval)
- **Handoff Checklist** in PRD Contract and PRD Template
- **Playbooks** filled with baseline content (6 files: new-project, new-feature, fix-bug, code-review, release, learning)
- **ROADMAP.md** with release history and plans through v1.0.0

### Changed

- **Constitution:** Status Draft → Active. Strengthened Principles 5, 8, 9. Added change management requirements (Why/Evidence/Risk/Migration Impact).
- **PRD Contract:** Rewritten from simple numbered list to detailed contract with Purpose, Must Include, Must NOT Include, and Format for each of 15 sections.
- **PRD Template:** Rewritten to align with upgraded contract. Added 7 missing sections.
- **PM Role:** Version 0.1.0 → 0.3.0. Added explicit boundary rules with concrete violation examples. Added PM Self Review responsibility.
- **Feature Workflow:** Version 0.1 → 0.3.0. Inserted Step 3 (PM Self Review), renumbered steps 4-9.
- **Architect Role:** Version 0.1.0 → 0.3.0. Added PRD Acceptance Gate.

### Fixed

- PM no longer proposes technical solutions (bcrypt, Argon2, TLS, etc.)
- PRD Contract no longer too lightweight for Architect consumption
- Missing PM Self Review step in workflow
- Missing Release Engineering standards

---

## v0.2.0

### Added

- Initial AES project structure
- Constitution (10 principles, Draft status)
- Roles (Product Manager, Architect, Backend Developer)
- Contracts (PRD, Architecture, Task, Review, Test Report, Release)
- Templates (PRD, Architecture, Task)
- Workflows (Feature)
- First Login Feature Validation

### Notes

Initial engineering baseline established after the first end-to-end validation of AES.



