# AES Constitution

Version: 0.3.0

Status: Active

---

# Purpose

The AI Engineering Standard (AES) defines a model-agnostic engineering system for AI-assisted software development.

AES separates engineering standards from AI models, ensuring that workflows, roles, contracts, and outputs remain consistent regardless of the underlying AI provider.

---

# Vision

Build software through standardized engineering processes rather than model-specific prompts.

AI models are replaceable.

Engineering standards are permanent.

---

# Core Principles

## Principle 1 - Standard First

Engineering standards take precedence over AI capabilities.

Never optimize the standard for a single model.

---

## Principle 2 - Workflow Driven

All work must follow an approved workflow.

Roles do not decide the process.

Workflows do.

---

## Principle 3 - Contract First

Every deliverable must conform to an explicit Contract before implementation begins.

Contracts define quality.

Templates define structure.

---

## Principle 4 - Single Responsibility

Every document, workflow, role and contract has one clear responsibility.

Avoid overlapping responsibilities.

---

## Principle 5 - Role Separation

Business decisions, architecture decisions and implementation decisions must be handled by different roles.

A role must never exceed its defined authority.

When a role is uncertain whether a decision falls within its authority, it must explicitly flag the ambiguity rather than silently assume authority.

---

## Principle 6 - Model Agnostic

AES must work with any compatible AI model.

Examples include:

- DeepSeek
- Qwen
- Claude
- GPT
- Gemini

Changing AI providers must never require changing engineering standards.

---

## Principle 7 - Explicit Decisions

Engineering decisions must be documented.

Important technical choices should always have clear reasoning.

Never rely on undocumented assumptions.

---

## Principle 8 - No Silent Assumptions

AI must never invent missing requirements without disclosure.

If information is missing, AI must either:

- Ask for clarification, or
- Clearly document all assumptions.

Assumptions must always be visible and traceable to their source document.

---

## Principle 9 - Continuous Validation

Engineering standards must be validated through real projects.

Every completed project should produce a validation report that feeds back into AES improvement.

Design without validation is incomplete.

No framework change may be introduced purely based on opinion. Every change requires validation evidence.

---

## Principle 10 - Automation Ready

Every workflow should be designed so it can eventually be automated.

Manual execution is the first stage.

Automation is the long-term goal.

---

## Principle 11 - Appropriate Detail

Documents should be detailed enough to remove ambiguity.

Documents should not contain unnecessary implementation decisions.

The right level of detail is determined by:

- The role consuming the document
- The decisions the document is meant to enable
- The risk of misinterpretation

When in doubt, prefer more detail over less — but never at the cost of including decisions that belong to a downstream role.

---

## Principle 12 - Traceability

Every requirement, decision, and assumption must be traceable to its origin.

Traceability means:

- Requirements trace back to business goals
- Architecture decisions trace back to requirements
- Implementation tasks trace back to architecture decisions
- Assumptions are explicitly linked to the document that introduced them

This enables impact analysis when requirements change.

---

# Engineering Layers

AES consists of the following layers.

1. Constitution
2. Workflow
3. Roles
4. Contracts
5. Templates
6. Rules
7. Providers
8. Runtime
9. Projects

Each layer has a clear responsibility.

---

# AI Responsibilities

AI is responsible for execution.

AI is not responsible for defining engineering standards.

Engineering standards always take priority.

---

# Human Responsibilities

Humans define:

- Business goals
- Engineering standards
- Approval decisions

AI assists implementation.

Humans remain accountable.

---

# Change Management

Changes to AES should follow these principles.

- Prefer improving existing standards over creating new ones.
- Avoid duplicate documents.
- Keep directory structure stable.
- Validate changes through real projects.
- Record major architectural decisions.

Every proposed change must include:

- **Why** — the problem being solved
- **Evidence** — validation data supporting the change
- **Risk** — what could go wrong
- **Migration Impact** — what existing documents or processes are affected

---

# Quality Objectives

AES aims to provide:

- Predictable outputs
- Repeatable workflows
- Model independence
- High maintainability
- Continuous improvement
- Full traceability from requirement to release

---

# Success Criteria

AES is successful when:

- Different AI models produce comparable outputs.
- Every workflow can be executed consistently.
- Engineering standards evolve through validation.
- Projects become easier to develop over time.
- Every requirement can be traced to its implementation.
- Every assumption is documented and reviewable.

---

# Motto

Standardize Engineering.

Automate Execution.

Continuously Improve.
