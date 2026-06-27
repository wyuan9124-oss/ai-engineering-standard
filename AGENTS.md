# AGENTS.md — AI Engineering Standard (AES)

> This file enables any AGENTS.md-compatible AI coding agent to work with AES.
> It is a thin router — detailed standards are in `.ai/`. Read this first, then follow the pointers.

---

## Project: AES (AI Engineering Standard)

A model-agnostic AI-native software engineering framework.

**Mission:** Build software through standardized engineering processes, not model-specific prompts.

**Core Principles:** No Silent Assumptions · Role Separation · Validation Driven Evolution · Model Agnostic Design · Appropriate Detail · Traceability

---

## Quick Start: What to Read

Read in this order when starting work on AES:

1. [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) — project vision, user background, architecture principles
2. [`.ai/docs/Constitution.md`](.ai/docs/Constitution.md) — 12 mandatory principles
3. [`.ai/docs/Architecture.md`](.ai/docs/Architecture.md) — framework layer architecture
4. Your assigned role file in [`.ai/roles/`](.ai/roles/)
5. Your assigned contract in [`.ai/contracts/`](.ai/contracts/)
6. Your assigned workflow in [`.ai/workflows/`](.ai/workflows/)

---

## Build & Verify Commands

```bash
# AES is a documentation framework — there is no build step.
# To verify structural integrity, check that all referenced files exist:
ls .ai/contracts/*.md .ai/templates/*.md .ai/roles/*.md .ai/workflows/*.md .ai/rules/*.md .ai/playbooks/*.md .ai/docs/*.md
```

---

## Project Structure

```
.ai/
    contracts/    ← Quality definitions (what "done" means)
    templates/    ← Structure for deliverables
    roles/        ← Agent persona definitions
    rules/        ← Engineering standards (Tier 1: always-on, Tier 2: contextual)
    workflows/    ← Process definitions
    playbooks/    ← Step-by-step guides
    docs/         ← Framework architecture and handoff
sandbox/          ← Project workspaces
validation/       ← Validation reports and change log
```

---

## Code Style & Conventions

AES is a Markdown documentation framework:
- All files: UTF-8, Markdown format
- Version headers: `Version: X.Y.Z`
- File naming: `kebab-case.md`
- Reference format: `[link text](relative/path.md)`

---

## Boundaries — Never Change

- Never redesign AES from scratch. Always evolve.
- Never introduce changes without validation evidence.
- Never add a role that overlaps with an existing role's authority.
- Never depend on a specific AI model.
- Never make assumptions silently — document or ask.

---

## Rules System

AES uses a three-tier rule loading system:

| Tier | Type | Activation |
|------|------|------------|
| **1** | Mandates | Always-on — every session |
| **2** | Principles | Contextual — when relevant |
| **3** | Skills | On-demand — by path or reference |

See [`.ai/rules/rule-priority.md`](.ai/rules/rule-priority.md) for conflict resolution order.
