# Multi-Agent Orchestration Protocol

Version: 0.5.0
Status: Active

---

# Purpose

Define how multiple AI agents coordinate work on the same AES project.

AES is designed for multi-agent collaboration — different roles handled by different AI systems (or different instances of the same system). This protocol ensures agents work together without conflict, duplication, or information loss.

---

# Core Principle

**Agents communicate through files, not chat.**

Each agent reads input files, produces output files, and signals completion through file state. There is no direct inter-agent communication. The file system is the message bus.

---

# Agent Roles

AES defines the following agent roles (from `.ai/roles/`):

| Role | Abbreviation | Workflow Steps |
|------|:---:|----------------|
| Product Manager | PM | 1-3 (Requirement → PRD → PM Self Review) |
| Architect | ARCH | 4-5 (Architecture → Task Breakdown) |
| Developer | DEV | 6 (Implementation) |
| Reviewer | REV | 7 (Code Review) |
| Security Engineer | SEC | 8 (Security Review) |
| QA | QA | 9 (Testing) |
| Documentation Engineer | DOC | 10 (Release) |

In a multi-agent setup, each role MAY be performed by a different AI agent instance. Multiple roles MAY be performed by the same agent instance if process constraints allow.

---

# Dispatch Rules

## Sequential Dispatch (Default)

Workflow steps execute sequentially. Step N must complete before Step N+1 starts.

```
PM → ARCH → DEV → REV → SEC → QA → DOC
```

Each step produces output files that the next step consumes. The agent performing Step N+1 reads the output files from Step N as input.

## Parallel Dispatch (Advanced)

Non-dependent steps MAY execute in parallel:

- **PM + Security Setup:** PM writes PRD while Security Engineer reviews dependency manifests (if available)
- **DEV + Test Planning:** Developer implements while QA reviews ACs and prepares test scenarios
- **Multiple DEV:** Multiple Developer agents MAY work on independent tasks simultaneously (see Task-level Parallelism)

## Task-Level Parallelism

When multiple Developer agents work on the same feature:

1. The Architect breaks the feature into dependency-ordered tasks
2. Independent tasks (no dependency between them) MAY be assigned to different Developer agents
3. Dependent tasks MUST be assigned to the same Developer agent or executed sequentially
4. Each Developer agent works from its own task file and produces its own output files

```
    TASK-001 (Token Service) ──→ DEV-A
                                   ↓
    TASK-002 (Token Store) ────→ DEV-A (depends on TASK-001)
    
    TASK-003 (Email Service) ──→ DEV-B (independent of TASK-001/002)
    
    TASK-004 (Reset Routes) ───→ DEV-C (depends on TASK-001)
```

---

# Communication Protocol

## File-Based Communication

Agents communicate exclusively through files:

| Communication Type | Mechanism | File(s) |
|-------------------|-----------|---------|
| Task assignment | Architect writes task files | `sandbox/<feature>/tasks/TASK-NNN.md` |
| Progress update | Agent writes context fact | `.memory/context/MEM-NNN-*.md` |
| Handoff completion | Agent writes output + updates AI-HANDOFF | Per step output files |
| Review feedback | Reviewer/QA writes review report | `sandbox/<feature>/review-report.md` |
| Escalation | Agent writes escalation note | `.memory/context/MEM-NNN-escalation.md` |

## Status File

Each workflow step produces a status file at `sandbox/<project>/status.md`:

```md
# Project Status

## Current Step
Step 4: Architecture Design

## Completed Steps
- [x] Step 1: Bug Report
- [x] Step 2: Triage
- [x] Step 3: Root Cause Analysis
- [ ] Step 4: Architecture Design (IN PROGRESS)
- [ ] Step 5: Implementation

## Current Agent
Architect (sandbox/password-reset/architecture.md)

## Next Agent
Developer (when Step 4 completes)
```

## Stalled Agent Handling

If an agent does not complete its step within the expected duration:

1. The status file records the stall with the timestamp of last activity
2. A new agent instance MAY be assigned to the same step (reads the current output and continues)
3. If the stalled agent produced partial output, the new agent reads it as input
4. If the stalled agent produced no output, the new agent restarts the step from the previous step's output

---

# Conflict Detection

## File-Level Conflicts

| Conflict | Detection | Resolution |
|----------|-----------|------------|
| Two agents writing to the same file | Last-writer-wins by timestamp | The second writer must read the first writer\'s output and merge if possible |
| Circular task dependencies | Detected during Task Breakdown | Architect must resolve before dispatching |
| Role boundary violation | Agent writes content outside its role authority | Detected during the next gate review (Reviewer, Security Engineer, QA) |

## Detection Mechanism

- **Git-based:** Before writing, the agent checks `git status` for uncommitted changes in the target file
- **Timestamp-based:** The agent reads the file's modification time before and after its work to detect concurrent writes
- **Gate-based:** Code Review (Step 7) and Security Review (Step 8) serve as conflict detection gates — they verify no role boundary violations occurred

## Prevention

- Each agent works from a task file that explicitly lists the files it should modify
- No agent modifies files outside its task scope
- Status file serves as a lock: only the agent whose step is "IN PROGRESS" may write to the output directory
- Parallel agents work in separate subdirectories (e.g., `sandbox/<feature>/tasks/DEV-A/`)

---

# Merge Strategy

## Sequential Merge (Default)

Since AES workflows are primarily sequential, merge conflicts are rare. The default strategy is:

1. Each agent commits its output before handoff
2. The next agent reads the committed output
3. No simultaneous editing of the same file

## Parallel Merge (Task-Level)

When multiple Developer agents work in parallel:

1. Each agent works in its own task subdirectory
2. Output files are named by task ID (e.g., `token-service.ts` belongs to TASK-001)
3. No two tasks produce the same output file
4. Integration testing (Step 9) verifies that all task outputs work together
5. If a file conflict is detected, the affected tasks must be re-sequenced

## Conflict Resolution Rules

| Scenario | Rule |
|----------|------|
| Two agents modified different files | No conflict. Accept both. |
| Two agents modified the same file but different sections | Accept both. Flag for review. |
| Two agents modified the same section of the same file | Reject second modification. First writer wins. Escalate to Architect. |
| One agent modified a file that another agent is currently reading | No conflict. The reader reads the pre-modification version. Notify on completion. |

---

# Safety Rules

1. **No parallel writes** to the same file. If a file needs modification, only one agent may modify it at a time.
2. **No silent overwrites.** Before writing, read the current state. If the file changed since your last read, re-read and re-evaluate.
3. **Each agent owns its output directory.** The PM owns `sandbox/<project>/prd/`. The Architect owns `sandbox/<project>/architecture/`. The Developer owns `sandbox/<project>/src/`.
4. **Status file is append-only.** Do not overwrite previous step status. Append new information.
5. **Failed agents leave artifacts.** If an agent cannot complete its step, it writes a failure note before exiting. Do not silently fail.

---

# Workflow Integration

The orchestration protocol is transparent to the workflow steps. Each step follows the same process regardless of whether the roles are performed by one agent or multiple agents:

1. Read inputs (status file, previous step outputs, memory facts)
2. Execute the step (produce output files)
3. Update status file (mark step complete, identify next agent)
4. Update memory facts (session context)
5. Signal handoff (output files ready for next agent)

---

# Related Documents

- workflows/feature.md (feature development workflow)
- workflows/bug-fix.md (bug fix workflow)
- workflows/refactor.md (refactor workflow)
- workflows/hotfix.md (hotfix workflow)
- .ai/docs/AI-HANDOFF.md (per-session operational handoff)
- MEMORY.md (structured memory system)
