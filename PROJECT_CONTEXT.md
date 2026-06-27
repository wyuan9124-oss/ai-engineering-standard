# AES (AI Engineering Standard)

Version: 0.2.0
Status: Active Development

---

# Project Vision

AES (AI Engineering Standard) is a personal AI-native software engineering framework.

The goal is not to generate code faster.

The goal is to create a repeatable engineering workflow where multiple AI systems can collaborate as specialized roles.

AES should eventually function as a complete software delivery standard for:

- Product Analysis
- Requirement Engineering
- Architecture Design
- Task Planning
- Validation
- Release Management

---

# User Background

The owner of AES is not a software engineer.

The owner has:

- HR / Recruiting background
- Limited programming experience
- Strong interest in AI-assisted software development

AES must therefore:

- Favor simplicity over complexity
- Explain engineering concepts explicitly
- Avoid hidden assumptions
- Provide complete files instead of partial patches whenever possible

---

# Current AI Tooling

Development Environment:

- VS Code
- Git
- PowerShell 7

AI Tools:

- ChatGPT
- Claude Code
- Codex Desktop
- VS Code Codex Extension

Current Constraint:

- International models may not always be available.
- AES should remain model-agnostic.
- Any workflow must be executable with domestic models if necessary.

---

# Architecture Principles

## Principle 1

No Silent Assumptions

Any assumption introduced by an AI role must be:

- Explicit
- Traceable
- Reviewable

---

## Principle 2

Role Separation

PM defines business requirements.

Architect defines technical solutions.

Implementation defines execution details.

No role should leak into another role's responsibilities.

---

## Principle 3

Validation Driven Evolution

AES evolves only after validation evidence.

No framework change should be introduced purely based on opinion.

---

## Principle 4

Model Agnostic Design

AES must not depend on:

- Claude
- GPT
- Gemini
- DeepSeek

Any model should be replaceable.

---

## Principle 5

Appropriate Detail

Documents should be detailed enough to remove ambiguity.

Documents should not contain unnecessary implementation decisions.

---

# Current Repository Structure

.ai/

    contracts/
        architecture.md
        prd.md

    templates/
        architecture.md
        prd.md

    roles/
        product-manager.md
        architect.md

    workflows/
        feature.md

    docs/
        Constitution.md

sandbox/

validation/

VERSION
CHANGELOG.md
ROADMAP.md

---

# First Validation

Feature:

User Login (Email + Password)

Purpose:

Validate the complete AES workflow.

Workflow:

Requirement
    ↓
PRD
    ↓
Architecture Review
    ↓
Validation

---

# Findings From First Validation

## Successes

1. PM generated a complete PRD.

2. Architect identified hidden assumptions.

3. Risks and dependencies were documented.

4. Validation process worked.

---

## Problems Found

### Problem 1

PRD contract is too lightweight.

Result:

Architect spent significant effort identifying missing information.

Needed:

PRD Contract Upgrade.

---

### Problem 2

PM role boundary is unclear.

PM sometimes proposed:

- bcrypt
- Argon2
- TLS

These belong to Architecture.

Needed:

Role clarification.

---

### Problem 3

Workflow lacks PM self-review.

Current:

Requirement
    ↓
PRD
    ↓
Architect

Target:

Requirement
    ↓
PRD
    ↓
PM Self Review
    ↓
Architect

---

# Release Strategy

Git is the source of truth.

No version folders.

No duplicated releases.

Release process:

Architecture Review
    ↓
Release
    ↓
VERSION Update
    ↓
CHANGELOG Update
    ↓
Git Commit
    ↓
Git Tag

---

# Git Status

Repository initialized.

Current Version:

v0.2.0

First Commit:

chore: initialize AES v0.2.0

Tag:

v0.2.0

---

# Planned Release

Target Version:

v0.3.0

Theme:

Foundation Hardening Release

Goals:

1. Upgrade PRD Contract

2. Upgrade PRD Template

3. Clarify Product Manager Role

4. Improve Constitution

5. Add PM Self Review Workflow

6. Introduce Release Engineering Standards

---

# Important Instruction For Future AI Agents

Do NOT redesign AES from scratch.

Do NOT introduce complexity without validation evidence.

Preserve:

- Model Agnostic Design
- Validation Driven Evolution
- Role Separation
- No Silent Assumptions

Every proposed change must include:

- Why
- Evidence
- Risk
- Migration Impact