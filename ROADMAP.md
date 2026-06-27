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
| v0.2.0 | — | Engineering Baseline | Current |
| v0.3.0 | — | Foundation Hardening | **In Progress** |

---

## v0.3.0 — Foundation Hardening

**Status:** In Progress

**Goals:**

- [x] Upgrade PRD Contract with detailed section requirements
- [x] Upgrade PRD Template to align with contract
- [x] Clarify PM Role boundaries (MUST NOT propose technical solutions)
- [x] Add PM Self Review gate to Feature Workflow
- [x] Introduce Release Engineering Standards (contract, playbook)
- [x] Fill empty playbooks with baseline content
- [x] Upgrade Constitution (Draft → Active, add Appropriate Detail and Traceability principles)
- [x] Create ROADMAP.md
- [ ] Validate v0.3.0 with a real feature

---

## v0.4.0 — Role Ecosystem (Planned)

**Theme:** Expand the role ecosystem beyond the core three roles.

**Candidate Goals:**

- Formalize Reviewer Role (currently referenced but has no role definition file)
- Formalize QA Role (currently referenced but has no role definition file)
- Formalize Documentation Engineer Role (currently referenced but has no role definition file)
- Define Rules layer (Coding Standards, Git Standards, Testing Standards, Security Standards)
- Add Frontend Developer Role
- Add cross-role interaction protocols

**Dependencies:** v0.3.0 validation evidence

---

## v0.5.0 — Workflow Ecosystem (Planned)

**Theme:** Expand workflow coverage beyond the Feature workflow.

**Candidate Goals:**

- Bug Fix Workflow (formalize the fix-bug playbook into a workflow)
- Refactor Workflow
- Release Workflow (formalize the release playbook into a workflow)
- Hotfix Workflow
- Workflow composition (nested workflows)

**Dependencies:** v0.4.0 role definitions

---

## v0.6.0 — Validation Framework (Planned)

**Theme:** Build systematic validation capabilities.

**Candidate Goals:**

- Automated contract compliance checking
- Cross-role handoff validation
- Model-agnostic output quality assessment
- Validation report templates

**Dependencies:** v0.5.0 workflows

---

## v1.0.0 — Production Readiness (Planned)

**Theme:** AES is stable enough for production use on real projects.

**Criteria:**

- All core roles defined and validated
- All core workflows defined and validated
- At least 3 complete projects executed with AES
- Cross-model validation completed (same project run with 2+ different AI models)
- No major contract changes for 2 consecutive releases

---

## Guiding Principles

All roadmap items must align with AES Constitution principles:

1. **Validation Driven:** No feature enters the roadmap without validation evidence from real projects.
2. **Model Agnostic:** No feature depends on a specific AI model.
3. **Role Separation:** New roles must not overlap with existing role responsibilities.
4. **No Silent Assumptions:** All roadmap assumptions must be explicit.

The roadmap is a living document. It evolves with every release based on validation findings.
