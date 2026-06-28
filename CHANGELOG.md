## v0.5.0 — Memory & Orchestration Foundation

### Added

- **ADR System** — .ai/docs/DECISIONS.md + DECISIONS.md with template, index, and 7 past ADR entries (ADR-0001 through ADR-0007)
- **RELEASE_STRATEGY.md** — formalized release process document: version numbering, release cadence, step-by-step process, checklist
- **ROADMAP_DETAIL.md** — sprint-level roadmap for v0.5.0 with 5 sprints, dependency map, risk register, and release criteria

### Changed

- **ROADMAP.md** — v0.4.0 validation marked complete, v0.5.0 promoted to Current status
- **VERSION** — 0.4.0 → 0.5.0

### Fixed

- ROADMAP.md missing v0.4.0 validation checkbox (was unchecked despite completed Password Reset validation)

---# Changelog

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

