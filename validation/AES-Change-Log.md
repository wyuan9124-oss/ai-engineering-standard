# AES Change Log

This file records every change to AES standards, with evidence and migration impact.

---

## 2026-06 — v0.3.0 Foundation Hardening Release

### Change 1: Constitution Upgraded (Draft → Active)

**Source:** validation/login-feature-report.md (v0.2.0)

**Why:** The Constitution was marked "Draft" since initialization. The first validation proved the principles work in practice. New principles (Appropriate Detail, Traceability) were identified as necessary.

**What Changed:**
- Status: Draft → Active
- Added Principle 11 (Appropriate Detail)
- Added Principle 12 (Traceability)
- Strengthened Principle 5 (Role Separation — added "flag ambiguity" clause)
- Strengthened Principle 8 (No Silent Assumptions — added "traceable to source" clause)
- Strengthened Principle 9 (Continuous Validation — added "no change without evidence")
- Added change management requirements (Why/Evidence/Risk/Migration Impact)
- Extended Success Criteria with traceability requirements

**Migration:** No breaking changes. All existing documents remain compatible.

---

### Change 2: PRD Contract Rewritten

**Source:** validation/login-feature-report.md (Issue 1: PRD Contract Too Lightweight)

**Why:** The v0.2.0 PRD Contract was a simple numbered list. The Architect spent significant effort identifying missing information during the login-feature validation. Each section needed explicit quality requirements.

**What Changed:**
- All 15 sections now have Purpose, Must Include, Must NOT Include, and Format
- Added Quality Gates (PM Self Review → Architect Review → Stakeholder Approval)
- Added Handoff Checklist with 15 verification items
- Added explicit distinction between business rules and architecture decisions
- Added Section Order requirement

**Migration:** Existing PRDs should be reviewed against the new contract. PRDs that don't include the Handoff Checklist or Quality Gates should be updated before their next Architecture review.

---

### Change 3: PRD Template Rewritten

**Source:** validation/login-feature-report.md (Issue 1: PRD Contract Too Lightweight)

**Why:** The v0.2.0 PRD Template was missing 7 sections that the upgraded contract requires. PMs following the old template would produce non-compliant PRDs.

**What Changed:**
- Added: Document Information, Functional Requirements, Business Rules, Non-Functional Requirements, Assumptions, Open Questions, Handoff Checklist
- All sections now use table format for consistency
- Added field-level guidance (e.g. "Max 5 sentences" for Overview)

**Migration:** Use the new template for all new PRDs. Existing PRDs should be migrated when they are next revised.

---

### Change 4: PM Role Boundary Clarification

**Source:** validation/login-feature-report.md (Issue 2: PM Role Boundary Unclear)

**Why:** During the login-feature validation, the PM proposed bcrypt, Argon2, and TLS — all Architecture decisions. The role definition needed explicit boundary rules.

**What Changed:**
- Added explicit "MUST NOT" list with 7 concrete examples
- Added "Common Boundary Violations" table with correct alternatives
- Added "Boundary Rule" for ambiguous cases
- Added PM Self Review as mandatory gate
- Added "Architect may reject" clause

**Migration:** PM agents must now follow the boundary rules. Existing PRDs that contain technical proposals should be revised before Architecture review.

---

### Change 5: Feature Workflow — PM Self Review Added

**Source:** validation/login-feature-report.md (Issue 3: Missing PM Self Review)

**Why:** The v0.2.0 workflow went directly from PRD Creation to Architecture Design. The PM had no opportunity to catch errors before the Architect consumed the PRD.

**What Changed:**
- Inserted Step 3: PM Self Review (mandatory gate)
- Renumbered subsequent steps (Architecture Design is now Step 4, etc.)
- Added explicit gate language and Handoff Checklist reference

**Migration:** All feature work must now include PM Self Review before Architecture handoff. Existing in-progress features should add this step at the next handoff point.

---

### Change 6: Release Engineering Standards Introduced

**Source:** validation/login-feature-report.md (Issue 4: No Release Engineering Standards)

**Why:** AES v0.2.0 had no defined release process. The release contract and playbook were empty stubs.

**What Changed:**
- Created contracts/release.md with 8 required sections
- Created playbooks/release.md with step-by-step process
- Feature Workflow Step 9 now references release contract
- Defined SemVer policy for AES versioning

**Migration:** All future releases must follow the Release Contract. Past releases are grandfathered.

---

### Change 7: Playbooks Filled

**Source:** AES initialization gap — all 6 playbook files existed as empty stubs.

**Why:** Empty files create confusion. AI agents opening an empty playbook don't know whether the file is intentionally empty or corrupted.

**What Changed:**
- playbooks/new-project.md — complete project initialization guide
- playbooks/new-feature.md — complete feature development guide
- playbooks/fix-bug.md — bug fix process with root cause analysis
- playbooks/code-review.md — review dimensions and steps
- playbooks/release.md — release execution guide
- playbooks/learning.md — systematic improvement process

**Migration:** No migration required. Playbooks are guides, not contracts.

---

## Pre-v0.3.0 Changes

### v0.2.0 — Initial Baseline

**Date:** Initial commit

**What Changed:** AES repository initialized with Constitution, Architecture, Roles, Contracts, Templates, Workflows, and first validation project (login-feature).

**Source:** Original AES design.
