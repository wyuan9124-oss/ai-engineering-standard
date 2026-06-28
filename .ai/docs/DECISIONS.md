# AES Decision Log

Version: 0.5.0
Status: Active

---

# Purpose

This document records all Architecture Decision Records (ADRs) for AES.

ADRs capture:
- **Context:** The problem being solved and the constraints affecting the decision
- **Decision:** The chosen approach and why
- **Alternatives:** What other options were considered and rejected
- **Consequences:** What becomes easier or harder as a result

This satisfies Constitution Principle 7 (Explicit Decisions) and Principle 12 (Traceability).

---

# ADR Template

Every ADR in AES follows this template:

```markdown
# ADR-NNNN: Title

## Status

[Proposed | Accepted | Deprecated | Superseded by ADR-NNNN]

## Context

What problem are we solving? What constraints exist?

## Decision

What did we choose and why?

## Alternatives Considered

| Alternative | Reason Rejected |
|-------------|-----------------|
| Option A | [reason] |
| Option B | [reason] |

Minimum 2 alternatives.

## Consequences

- **Positive:** [what becomes easier]
- **Negative:** [what becomes harder]
- **Neutral:** [side effects]

## Compliance

How is adherence to this decision verified?

## Notes

ADR-NNNN is part of the AES decision log.
```

---

# ADR Index

| ADR | Title | Status | Supersedes | Superseded By |
|-----|-------|--------|------------|---------------|
| 0001 | Model-Agnostic Architecture | Accepted | — | — |
| 0002 | Separation of Contracts and Templates | Accepted | — | — |
| 0003 | Role-Based Workflow Design | Accepted | — | — |
| 0004 | Rule-Priority System (Tiered Rules) | Accepted | — | — |
| 0005 | Validation-Driven Evolution | Accepted | — | — |
| 0006 | Quality Gates in Workflow | Accepted | — | — |
| 0007 | File-Based Project Structure (Markdown, no build) | Accepted | — | — |

---

# ADR Records

## ADR-0001: Model-Agnostic Architecture

### Status

Accepted

### Context

AES must work with multiple AI models (Claude, GPT, DeepSeek, Qwen, Gemini). If AES is designed around a specific model's capabilities, switching providers breaks the engineering process.

### Decision

AES is defined entirely through model-agnostic documents: Markdown files, contracts, templates, and workflows. No document references or depends on a specific AI model's prompt format, API, or capability.

AI models are replaceable. Engineering standards are permanent.

### Alternatives Considered

| Alternative | Reason Rejected |
|-------------|-----------------|
| Model-specific prompt libraries | Creates vendor lock-in. Each model has different prompt syntax. |
| Model-agnostic with adapter layer | Adds unnecessary complexity. Markdown is universal. |
| Targeted optimization for one model | Contradicts the project mission — AES is designed for model independence. |

### Consequences

- **Positive:** Any compatible model can participate in AES workflows
- **Positive:** No migration cost when switching providers
- **Negative:** Cannot leverage model-specific features (e.g., Claude artifacts, GPT function calling)
- **Neutral:** All communication is through files, not chat

### Compliance

Every commit is reviewed to ensure no model-specific dependencies were introduced.

### Notes

ADR-0001 is the foundational decision of AES. All other ADRs derive from this principle.

---

## ADR-0002: Separation of Contracts and Templates

### Status

Accepted

### Context

Early AES development showed that the PRD document served two conflicting purposes: defining what a PRD must contain (quality bar) and providing a starting structure (format). When the quality bar changed, the template had to change too, and vice versa.

### Decision

Split deliverable definitions into two layers:
- **Contracts** — define what "done" means (quality bar, required sections, must-include/must-not-include rules)
- **Templates** — provide a starting structure (format, placeholders, examples)

Contracts version independently from templates. A contract change is a MINOR release; a template change is a PATCH release.

### Alternatives Considered

| Alternative | Reason Rejected |
|-------------|-----------------|
| Single document (contract + template combined) | Creates coupling between quality bar and format. Changing one forces changes to the other. |
| Template-only with inline quality rules | Blurs the line between guideline and requirement. Harder to verify compliance. |
| Contract-only (no templates) | Increases friction for new users. Templates reduce the blank-page problem. |

### Consequences

- **Positive:** Contracts and templates can evolve at different cadences
- **Positive:** Clear separation of concerns — quality vs. structure
- **Negative:** Two files to maintain per deliverable type
- **Neutral:** New users must learn the distinction

### Compliance

Every deliverable in `.ai/templates/` must have a corresponding contract in `.ai/contracts/`. The contract version must be referenced in the template header.

### Notes

Implemented in v0.2.0. The PRD Contract and PRD Template were the first pair.

---

## ADR-0003: Role-Based Workflow Design

### Status

Accepted

### Context

AES needs to support multi-agent collaboration where different AI instances or different roles handle different parts of software development. Without clear role boundaries, agents either duplicate work or make conflicting decisions.

### Decision

Each workflow step is assigned to exactly one role. Roles are defined with:
- Clear responsibilities (what they do)
- Clear boundaries (what they must not do)
- Handoff criteria (when their work is complete)

A role must never exceed its defined authority. When uncertain, the role must flag the ambiguity rather than silently assume authority.

### Alternatives Considered

| Alternative | Reason Rejected |
|-------------|-----------------|
| Monolithic single-agent workflow | Doesn't leverage multi-agent collaboration. Single point of failure. |
| Dynamic role assignment per task | Hard to verify consistency. Roles would vary between sessions. |
| Role-based with fuzzy boundaries | Creates role conflicts. Two agents making the same decision differently. |

### Consequences

- **Positive:** Clear accountability for every workflow step
- **Positive:** Parallel execution possible (non-dependent roles can work simultaneously)
- **Negative:** More files to create per project (one per role)
- **Negative:** Rigid — a role cannot flex into another role's area even when trivial

### Compliance

Workflows must reference specific roles. No workflow step may be assigned to a generic "AI" role without specifying which role executes it.

### Notes

Enforced by Constitution Principle 5 (Role Separation).

---

## ADR-0004: Rule-Priority System (Tiered Rules)

### Status

Accepted

### Context

As AES grew, rules from different domains (security, testing, logging, documentation, git) began to conflict. For example, a security rule requiring encryption might conflict with a testing rule requiring plaintext inspection. There was no mechanism to resolve rule conflicts.

### Decision

Rules are organized into three tiers with explicit priority:

| Tier | Name | Activation | Example |
|------|------|------------|---------|
| 1 | Mandates | Always-on, every session | Security, Code Completion, Logging |
| 2 | Principles | Contextual, when relevant | Architecture, Testing, Git, Docs |
| 3 | Skills | On-demand, by reference | Future: project-specific rules |

Tier 1 rules always win. Within a tier, a numbered priority system (P0-P7) resolves conflicts:

P0 > P1 > P2 > P3 > P4 > P5 > P6 > P7

### Alternatives Considered

| Alternative | Reason Rejected |
|-------------|-----------------|
| Flat rule list with no priority | Conflicts cannot be resolved algorithmically. Human judgment needed every time. |
| Weighted scoring system | Over-engineered for the current scale. Priority tiers are simpler and sufficient. |
| Model-based resolution (AI decides) | Violates model-agnostic principle. Different models would resolve conflicts differently. |

### Consequences

- **Positive:** Rule conflicts are resolved deterministically
- **Positive:** Easy to add new rules — just assign a priority
- **Negative:** Priority numbers are subjective — P5 in one context might feel like P3 in another
- **Negative:** Tier 3 (Skills) is designed but empty (deferred to v0.5.0+)

### Compliance

Every rule file must declare its tier and priority. Rule priority is verified during code review.

### Notes

Implemented in v0.4.0. Inspired by awesome-agv and agent-rules community projects.

---

## ADR-0005: Validation-Driven Evolution

### Status

Accepted

### Context

Early AES development involved adding features based on intuition and community patterns. There was no systematic way to determine whether a new feature actually improved the framework. Features accumulated without evidence of effectiveness.

### Decision

AES evolves only through validation evidence. Every release must include:
1. A real project that exercises the new capabilities
2. A validation report documenting what worked and what didn't
3. Specific findings that inform the next release

No framework change may be introduced purely based on opinion. Every change requires validation evidence.

### Alternatives Considered

| Alternative | Reason Rejected |
|-------------|-----------------|
| Design-by-opinion (add features based on author judgment) | No evidence basis. Prone to over-engineering and unused features. |
| Community-driven (add features based on GitHub stars/issues) | AES is a personal framework. Community volume is not a reliable signal. |
| Needs-based (add features when a project requires them) | Reactive. May lead to inconsistent design. |

### Consequences

- **Positive:** Every feature is validated before it becomes permanent
- **Positive:** Validation reports create a traceable improvement history
- **Negative:** Slower iteration — each release requires a validation project
- **Negative:** Validation subjects are limited by the author's project needs

### Compliance

Each release directory in `validation/` must contain:
1. A validation report with findings
2. A change log entry mapping findings to v0.x.0 changes

### Notes

Enforced by Constitution Principle 9 (Continuous Validation). The login-feature (v0.2.0) and password-reset (v0.4.0) validations are the first examples.

---

## ADR-0006: Quality Gates in Workflow

### Status

Accepted

### Context

Early AES workflows were linear pipelines: each step handed off to the next with no verification that the output met quality standards. Errors propagated downstream until they were caught late (or not at all). In the v0.2.0 login-feature validation, the Architect spent significant effort identifying missing information that the PM should have caught.

### Decision

Insert Quality Gates at key workflow handoffs. Each gate is:
- Assigned to a specific role
- Has clear pass/fail criteria
- Must produce a review artifact (report, checklist)
- Can block workflow progression if failed

The current workflow has 6 gates: PM Self Review → PRD Acceptance → Code Review → Security Review → Testing → Final Audit.

### Alternatives Considered

| Alternative | Reason Rejected |
|-------------|-----------------|
| No gates (pure pipeline) | Issues propagate downstream. Late discovery increases rework cost. |
| Single gate at the end (final review) | Too late. Architecture issues found during testing are much more expensive to fix. |
| Gates at every step | Too heavy for small features. The 6-gate approach balances rigor with velocity. |

### Consequences

- **Positive:** Issues are caught at the earliest possible stage
- **Positive:** Each gate catches different issue classes (proven in v0.4.0 validation)
- **Negative:** More workflow steps for simple features
- **Negative:** Gate fatigue — too many gates may encourage skipping

### Compliance

Every workflow must document its Quality Gates. Each gate must reference the responsible role and the pass/fail criteria.

### Notes

6-gate design validated in v0.4.0 password-reset project. Each gate caught unique issues — no gate was redundant.

---

## ADR-0007: File-Based Project Structure (Markdown, No Build)

### Status

Accepted

### Context

AES needs a project structure that:
- Is accessible to any AI model without special tooling
- Can be versioned with Git
- Does not require a build step
- Is human-readable without rendering

### Decision

AES uses a flat Markdown file structure:
- All files are UTF-8 Markdown
- No build step — files are consumed directly by AI models
- No external dependencies
- File naming: `kebab-case.md`
- Reference format: `[link text](relative/path.md)`

The `.ai/` directory contains all framework files. The `sandbox/` directory contains project workspaces. The `validation/` directory contains validation reports.

### Alternatives Considered

| Alternative | Reason Rejected |
|-------------|-----------------|
| YAML/JSON frontmatter with structured data | More machine-readable but harder for humans. Markdown is universal. |
| Database-backed (SQLite, etc.) | Requires model-specific tooling. Not all models can query databases. |
| Static site generator | Adds a build step. Violates "no build" principle. |

### Consequences

- **Positive:** Any AI model can read AES files without special tools
- **Positive:** Git diff works naturally on Markdown
- **Positive:** No build failures
- **Negative:** No structured data validation (no JSON Schema)
- **Negative:** Cross-references are manual — no automated link checking

### Compliance

Every directory must follow the naming convention. All references between files must use relative Markdown links.

### Notes

This decision makes AES accessible to any AI tool that can read text files — from Claude Code to Codex to ChatGPT.

---

# ADR Process

## When to Create an ADR

Create an ADR when:
- A new architectural decision affects multiple roles or workflows
- An existing decision is being reconsidered
- A design choice has significant consequences
- A tradeoff was made that future readers need to understand

## ADR Workflow

1. **Propose** — Create the ADR with Status: Proposed
2. **Review** — At least one other role reviews the ADR
3. **Accept** — Change Status to Accepted
4. **Implement** — Execute the decision
5. **Deprecate** — If superseded, update Status and link to superseding ADR

## Numbering

ADR numbers are sequential and never reused. If an ADR is superseded, the replacement gets a new number and links back to the superseded ADR.

---

# ADR Workflow Integration

The ADR process is integrated into the Feature Workflow:

| Workflow Step | ADR Activity |
|---------------|-------------|
| Step 2 (PRD) | Identify decisions that need ADRs |
| Step 4 (Architecture) | Create/update ADRs |
| Step 7 (Code Review) | Verify ADR compliance |
| Step 10 (Release) | Audit ADR completeness |

---

`DECISIONS.md` is part of the AES documentation framework.
