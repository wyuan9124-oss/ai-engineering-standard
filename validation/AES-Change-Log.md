# AES Change Log

This file records every change to AES standards, with evidence and migration impact.

---

## 2026-06 — v0.4.0 Rules & Agent Ecosystem

### Change 1: Rules Layer Created

**Source:** Community research — [awesome-agv](https://github.com/irahardianto/awesome-agv), [agent-framework](https://github.com/corvis-labs/agent-framework), [agent-rules](https://github.com/btakita/agent-rules)

**Why:** All AES roles referenced "Rules" (Documentation Rules, Naming Rules, Writing Standards, etc.) but these rules were never defined. The community has converged on multi-tier rule systems that minimize noise while maximizing coverage.

**What Changed:**
- Created `.ai/rules/` directory with 8 rule files
- Three-tier loading: Tier 1 Mandates (always-on) + Tier 2 Principles (contextual) + Tier 3 Skills (future)
- Rule Priority: P0 (Security) through P7 (Brevity) with 4 conflict resolution rules
- All roles updated to reference specific rule files

**Migration:** Roles must now comply with Tier 1 Mandates in every session. Existing projects should read rules/rule-priority.md first.

---

### Change 2: Agent Ecosystem (4 New Roles)

**Source:** Community research — [agent-framework](https://github.com/corvis-labs/agent-framework) 5-agent team, [awesome-agv](https://github.com/irahardianto/awesome-agv) 21 agent personas, [ai-sdlc](https://github.com/ai-sdlc-framework/ai-sdlc) Cross-Harness Review

**Why:** AES v0.3.0 Feature Workflow referenced Reviewer, QA, and Documentation Engineer but had no role definition files for them. Community consensus says Security must be an independent role — self-assessment of security is ineffective.

**What Changed:**
- Created Reviewer role (v0.4.0) — 6-dimension code review with finding classification
- Created Security Engineer role (v0.4.0) — Independent security gate, cannot be bypassed
- Created QA role (v0.4.0) — Testing gate with Go/No-Go recommendation
- Created Documentation Engineer role (v0.4.0) — Release gate with Final Audit Checklist
- Backend Developer role upgraded to v0.4.0 with Implementation Checklist

**Migration:** Feature Workflow now has 10 steps. Security Review (Step 8) is a mandatory gate — no release without SEC approval.

---

### Change 3: Quality Gates Upgraded

**Source:** [agent-framework](https://github.com/corvis-labs/agent-framework) 3 human-in-the-loop gates, [ai-sdlc](https://github.com/ai-sdlc-framework/ai-sdlc) Definition-of-Ready gate

**Why:** AES v0.3.0 had checklists but no enforced gates. A checklist that can be skipped is not a gate.

**What Changed:**
- Feature Workflow: 6 enforced Quality Gates (PM Self Review → PRD Acceptance → Code Review → Security Review → Testing → Final Audit)
- Each gate has a Pass Condition and an enforcing role
- Security Review gate: No Critical/High findings may remain unresolved
- Testing gate: QA provides Go/No-Go/Go with Conditions recommendation

**Migration:** All features must pass all 6 gates. Gates cannot be skipped or bypassed.

---

### Change 4: Contracts Filled & Upgraded

**Source:** Gap analysis — contracts/review.md and contracts/test-report.md were empty stubs since v0.2.0.

**Why:** Empty contracts are worse than no contracts — they create the illusion of a standard without any content.

**What Changed:**
- contracts/review.md: Filled with finding classification, required sections, quality requirements
- contracts/test-report.md: Filled with AC verification matrix, defect tracking, release recommendation
- contracts/architecture.md: v0.1.0 → v0.4.0, expanded 10→14 sections, added Quality Gates
- templates/architecture.md: Rewritten to match upgraded contract

**Migration:** All new reviews, test reports, and architecture documents must comply with upgraded contracts.

---

### Change 5: Cross-Tool Compatibility (AGENTS.md)

**Source:** AGENTS.md Spec (Linux Foundation), [awesome-agent-conventions](https://github.com/ItamarZand88/awesome-agent-conventions)

**Why:** AES was designed for Claude Code but should work with any AI coding agent. AGENTS.md is the cross-tool standard adopted by 30+ agents.

**What Changed:**
- Created AGENTS.md at project root as thin router
- Follows AGENTS.md Spec: build commands, code style, project structure, boundaries
- Points to `.ai/` for detailed standards (progressive disclosure pattern)

**Migration:** AI agents should read AGENTS.md first, then follow the pointers to `.ai/`.

---

## Pre-v0.4.0 Changes

### v0.3.0 — Foundation Hardening (2026-06)

See full v0.3.0 entries above. Key changes: Constitution Draft→Active, PRD Contract rewrite, PRD Template upgrade, PM Role boundary clarification, PM Self Review, Release Engineering, Playbooks filled.

### v0.2.0 — Initial Baseline

AES repository initialized with Constitution, Architecture, Roles, Contracts, Templates, Workflows, and first validation project (login-feature).
