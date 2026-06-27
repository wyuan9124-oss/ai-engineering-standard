# Changelog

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
- **PRD Template:** Rewritten to align with upgraded contract. Added 7 missing sections (Document Information, Functional Requirements, Business Rules, Non-Functional Requirements, Assumptions, Open Questions, Handoff Checklist).
- **PM Role:** Version 0.1.0 → 0.3.0. Added explicit boundary rules with concrete violation examples. Added PM Self Review responsibility.
- **Feature Workflow:** Version 0.1 → 0.3.0. Inserted Step 3 (PM Self Review), renumbered steps 4-9. Added explicit gate language.

### Fixed

- PM no longer proposes technical solutions (bcrypt, Argon2, TLS, etc.) — addressed through boundary clarification
- PRD Contract no longer too lightweight for Architect consumption — addressed through detailed section requirements
- Missing PM Self Review step in workflow — addressed through Feature Workflow upgrade
- Missing Release Engineering standards — addressed through new contract and playbook

### Validation

All changes in v0.3.0 are based on findings from the v0.2.0 login-feature validation. See `validation/login-feature-report.md` for evidence.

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
