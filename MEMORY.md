# AES Memory System

Version: 0.5.0
Status: Active

---

# Purpose

Define a structured memory system for persisting context between AI sessions.

AES projects may span multiple sessions with different AI models, tools, or contexts. Without a memory system, each session starts from scratch — previous findings, decisions, and context are lost.

The memory system solves this by storing individual facts as structured files that any AI agent can read and write.

---

# Core Principle

**One fact = one file.**

Each memory fact is a single, self-contained Markdown file in a predictable location. An AI agent reads all relevant facts at session start and writes new facts at session end.

---

# Fact Format

Each memory fact is a Markdown file with YAML frontmatter:

```md
---
id: MEM-NNN
type: [decision | assumption | context | lesson | pattern | reference]
title: "Short, descriptive title"
created: YYYY-MM-DD
updated: YYYY-MM-DD
status: [active | referenced | archived]
tags: [tag1, tag2]
source: "path/to/source-document.md"
related: [MEM-NNN, ADR-NNNN]
project: "project-name"
---

# [Title]

One paragraph describing the fact. What was learned, decided, or assumed?

## Details

Additional context. No more than 3 paragraphs.

## Evidence

Why this fact is true. Reference source documents or validation results.
```

## Required Fields

| Field | Required | Description |
|-------|:---:|-------------|
| `id` | ✅ | Unique identifier. Format: MEM-NNN |
| `type` | ✅ | One of: decision, assumption, context, lesson, pattern, reference |
| `title` | ✅ | Short, descriptive title (maximum 15 words) |
| `created` | ✅ | Date the fact was first recorded |
| `updated` | ✅ | Date the fact was last modified |
| `status` | ✅ | active / referenced / archived |
| `project` | ✅ | The AES project this fact belongs to |

## Optional Fields

| Field | Description |
|-------|-------------|
| `tags` | Keywords for filtering |
| `source` | Source document that generated this fact |
| `related` | Related memory facts or ADRs |

---

# Fact Types

| Type | When to Create | Example |
|------|---------------|---------|
| **decision** | An architectural or design choice was made | "Use crypto.randomBytes for token generation" |
| **assumption** | An assumption was documented | "Email delivery latency < 5s" |
| **context** | Session context that future agents should know | "Password Reset feature: Step 4 (Architecture) completed" |
| **lesson** | Something was learned during implementation | "Rate limiting must be applied before token generation" |
| **pattern** | A reusable pattern was discovered | "Input validation at boundary pattern" |
| **reference** | External resource worth remembering | "OWASP Top 10 checklist" |

---

# Directory Structure

```
<project-root>/
    .memory/
        decisions/       ← type: decision
        assumptions/     ← type: assumption
        context/         ← type: context
        lessons/         ← type: lesson
        patterns/        ← type: pattern
        references/      ← type: reference
```

Each subdirectory contains numbered fact files:

```
.memory/
    decisions/
        MEM-001-user-auth-method.md
        MEM-002-token-format.md
    context/
        MEM-003-session-progress.md
    lessons/
        MEM-004-rate-limiting-order.md
```

File naming: `MEM-NNN-kebab-case-title.md`

---

# Lifecycle

```
Active → Referenced → Archived
```

| Status | Meaning | Use Case |
|--------|---------|----------|
| **active** | Currently relevant. Should be read at session start. | Recent decisions, current context, active assumptions |
| **referenced** | Still valid but not currently active. Read when specifically needed. | Older decisions, established patterns |
| **archived** | No longer relevant. Skip during normal reads. | Superseded decisions, completed context, false assumptions |

Transition rules:
- **active → referenced:** Automatically after 3 sessions without modification, or when superseded by a new fact
- **active → archived:** When explicitly marked as superseded or invalid
- **referenced → active:** When a new session explicitly needs this fact
- **archived:** Facts are never deleted — only archived

---

# AI Agent Workflow

## Session Start

1. Read all `.memory/**/*.md` files with `status: active`
2. Read `.memory/**/*.md` files with `status: referenced` that match the current feature/task tags
3. Read `.ai/docs/AI-HANDOFF.md` for the current project state
4. Begin the assigned workflow step

## Session End

1. Create or update memory facts:
   - Add a **context** fact with the session's progress
   - Add **decision** facts for any decisions made
   - Add **lesson** facts for anything learned
   - Update existing facts if their status changed
2. Update AI-HANDOFF.md with current project state
3. Facts are written before the session ends, even if the workflow step is incomplete

## Reading Facts

An AI agent should read:
- All active facts unconditionally
- Referenced facts that match the current task's tags
- No archived facts (unless explicitly requested)

## Writing Facts

When creating a new fact:
1. Determine the highest existing MEM-NNN number across all subdirectories
2. Increment by 1
3. Place the file in the correct subdirectory
4. Fill all required fields

When updating an existing fact:
1. Update the `updated` field
2. Change `status` if applicable
3. Append to the body content (do not overwrite unless correcting an error)

---

# Integration with AES Documents

| AES Document | Memory Relationship |
|--------------|--------------------|
| ADR (DECISIONS.md) | Formal, permanent architectural decisions. Memory facts are lighter, session-level records. |
| AI-HANDOFF.md | Per-session operational handoff. Memory facts persist across all sessions. |
| Assumptions in PRD | Business/requirement assumptions. Memory facts capture implementation assumptions. |
| Validation reports | Validation findings may become lesson or pattern memory facts. |

---

# Example

```md
---
id: MEM-001
type: decision
title: "Use crypto.randomBytes for reset token generation"
created: 2026-06-28
updated: 2026-06-28
status: active
tags: [security, tokens, password-reset]
source: ".ai/roles/security-engineer.md"
related: [ADR-0001, ADR-0004]
project: "password-reset"
---

# Use crypto.randomBytes for reset token generation

Reset tokens must be cryptographically random to prevent token guessing attacks. The Node.js crypto.randomBytes API provides CSPRNG-generated random bytes.

## Details

Token length: 32 bytes (256 bits). Encoded as 64-character hex string. Single-use with 15-minute TTL.

## Evidence

Security Mandate S2 (Authentication) requires secure token generation. OWASP recommends at least 128 bits of entropy for session tokens.
```

---

`MEMORY.md` is part of the AES documentation framework.
