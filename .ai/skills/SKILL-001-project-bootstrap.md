---
id: SKILL-001
name: "project-bootstrap"
version: "0.7.0"
tier: 3
type: skill
activation: on-demand
tags: [setup, project, bootstrap, new-project]
description: "Rules and steps for bootstrapping a new AES project from scratch"
---

# Project Bootstrap Skill

## Overview

This Skill defines the steps to create a new project using the AES framework. Follow this Skill when starting a new software project with AES.

## When to Use

- Starting a new project
- Creating a new sandbox workspace
- Setting up the initial project structure

## Prerequisites

- AES framework installed (`.ai/` directory available)
- Git initialized in the project repository
- AI tool (Claude Code, Codex Desktop, etc.) with AES AGENTS.md loaded

## Steps

### Step 1: Create Sandbox Directory

Create `sandbox/<project-name>/` with:
- `requirement.md` — one-line description of the project idea
- `README.md` — project overview

### Step 2: Run Feature Workflow

Follow the Feature Workflow (`.ai/workflows/feature.md`):

1. **Requirement** — Document the project requirement
2. **PRD** — Product Manager creates PRD (use `contracts/prd.md` + `templates/prd.md`)
3. **PM Self Review** — Verify PRD completeness
4. **Architecture** — Architect creates Architecture Document (use `contracts/architecture.md` + `templates/architecture.md`)
5. **Task Breakdown** — Break into tasks (use `contracts/task.md` + `templates/task.md`)
6. **Implementation** — Developer implements each task
7. **Code Review** — Reviewer checks code
8. **Security Review** — Security Engineer verifies
9. **Testing** — QA validates
10. **Release** — Documentation Engineer releases

### Step 3: Pre-commit Hook Setup

```bash
git config core.hooksPath .githooks
```

### Step 4: Memory Initialization

Create `.memory/` directory:
- `.memory/context/` — session context
- `.memory/decisions/` — implementation decisions
- `.memory/lessons/` — lessons learned

## Rules

- Follow the Feature Workflow exactly. Do not skip steps.
- Create all required artifacts (PRD, Architecture, Tasks).
- Use the Handoff Checklist before moving to the next step.
- Initialize memory facts at the end of each session.

## Output

A fully initialized AES project with:
- Sandbox directory with requirement
- First PRD drafted
- Git repository configured
- Pre-commit hooks enabled
- Memory directory initialized
