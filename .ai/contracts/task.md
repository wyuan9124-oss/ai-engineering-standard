# Task Contract

Version: 0.5.0

---

# Purpose

Define the minimum required structure and quality bar for a Development Task.

Every task produced in AES must comply with this contract before it is handed off from the Architect to the Developer.

This contract exists to ensure that every task is self-contained, unambiguous, and verifiable — so the Developer can implement without requiring clarification.

---

# Required Sections

## 1. Document Information

**Purpose:** Establish task identity and audit trail.

Must include:

- Task ID (format: TASK-NNN)
- Document version (semantic, e.g. 1.0.0)
- Date of last update
- Author role (Architect)
- Status (Draft / In Progress / In Review / Done / Blocked)

Must NOT include:

- Business requirements (these are in the PRD)
- Architecture rationale (this is in the Architecture Document)

---

## 2. Title

**Purpose:** Uniquely identify the task at a glance.

Must include:

- A short, descriptive title (maximum 10 words)
- The component or module name in parentheses

Example: `TASK-001: Token Service (Authentication)`

Must NOT include:

- Implementation details
- Specific file names or line numbers

---

## 3. Description

**Purpose:** Provide a clear, self-contained summary of what needs to be done.

Must answer:

- What component or module is being built or modified?
- What behavior or capability is being added or changed?
- How does this task relate to the overall feature?

Maximum length: 5 sentences. If it takes longer to explain, the task scope may be too broad and should be split.

Must NOT include:

- How the task should be implemented
- Specific technology decisions

---

## 4. Input

**Purpose:** Identify the source documents the Developer needs to read before starting.

Must include:

- The PRD section or requirement ID relevant to this task
- The Architecture Document section or diagram relevant to this task
- Any upstream tasks whose output is consumed by this task

Format for each input:

- Source document: [filename.md]
- Relevant section: [section name or ID]
- What to extract: [what the Developer needs from this source]

Must NOT include:

- Documents already consumed at the project level (standards, style guides)
- Documents that are not yet finalized

---

## 5. Expected Output

**Purpose:** Define what the Developer must produce.

Must include for each deliverable:

- File path (relative to project root)
- Whether it is a new file or a modification
- Brief description of the deliverable's contents

Format:

- `src/services/token-service.ts` (NEW) — Token generation, validation, and expiration logic
- `tests/token-service.test.ts` (NEW) — Unit tests for all Token Service scenarios

Must NOT include:

- How to implement the deliverable
- Internal implementation details

---

## 6. Acceptance Criteria

**Purpose:** Define the conditions that must be met for the task to be considered complete.

Each acceptance criterion must be:

- **Binary:** Pass or fail — no partial or subjective criteria
- **Verifiable:** Can be checked by automated tests or manual inspection
- **Complete:** Collectively cover all functional and non-functional expectations

Format: `AC-NNN: Given [precondition], when [action], then [expected outcome].`

Example: `AC-001: Given a valid token that has not expired, when the system validates it, then the system returns true and extends the token lifetime by its configured duration.`

Each AC must trace to a functional requirement (FR-XXX from the PRD) or architecture decision (ADR-NNNN).

Must NOT include:

- Implementation-specific assertions (e.g. "the method returns a Promise")
- Testing tool or framework specifications

---

## 7. Technical Requirements

**Purpose:** Define implementation constraints that the Developer must follow.

Must include for each requirement:

- What the constraint is
- Why it exists (reference to ADR, rule, or security mandate)
- How compliance is verified

Examples:

- "All data at rest must be encrypted using AES-256-GCM. (ADR-0004, Security Mandate S3) Verification: Code review."
- "All public API methods must have JSDoc/TSDoc comments. (Documentation Rule D1) Verification: Linter check."

Must NOT include:

- Design decisions that belong to the Developer (e.g. variable naming styles)
- Requirements already covered by Tier 1 Mandates or Tier 2 Principles

---

## 8. Dependencies

**Purpose:** Identify task ordering constraints.

Must include:

- **Task dependencies:** Other tasks that must be completed before this task can start
- **Module dependencies:** External services or libraries required
- **Data dependencies:** Existing data or state needed

Format for each dependency:

- Dependency: [task ID or module name]
- Type: [Task / Module / Data]
- Impact if unmet: [what happens]

Must NOT include:

- Soft preferences (nice-to-have orderings)
- Dependencies that belong to a different feature

---

## 9. Priority

**Purpose:** Communicate the importance and urgency of the task.

| Priority | Definition | Example |
|----------|------------|---------|
| Critical | Blocking other tasks; must be done immediately | Authentication service |
| High | Core functionality; should be done early | Main API routes |
| Medium | Standard priority | Data validation |
| Low | Nice-to-have; can be deferred | Logging improvements |

The Architect assigns priority based on the dependency graph and release timeline.

---

## 10. Complexity

**Purpose:** Provide an effort estimate for planning and sequencing.

| Level | Estimated Effort | Characteristics |
|-------|-----------------|-----------------|
| XS | < 1 hour | One file change, no new logic |
| S | 1–4 hours | Single function/module, straightforward |
| M | 4–8 hours | Multiple files, moderate logic |
| L | 1–3 days | Cross-module changes, significant logic |
| XL | 3–5 days | System-wide changes, high risk |

The Architect estimates complexity. If the Developer disagrees, the task must be re-estimated before implementation begins.

---

## 11. Risks

**Purpose:** Identify what could go wrong during implementation.

Each risk must include:

- Description of the risk
- Likelihood (Low / Medium / High)
- Impact (Low / Medium / High)
- Mitigation strategy
- Owner (role responsible for monitoring)

Focus on:

- Technical risks (new technology, complex logic, unfamiliar domain)
- Integration risks (interfaces with other modules or services)
- Data risks (migration, consistency, loss)

---

## 12. Implementation Checklist

**Purpose:** Provide a structured self-review for the Developer before the task is handed off for Code Review.

Must include:

- [ ] Code compiles without errors
- [ ] All Acceptance Criteria are covered by tests
- [ ] All tests pass
- [ ] All Technical Requirements are satisfied
- [ ] Security Mandate items are verified (see security-mandate.md)
- [ ] Logging Mandate items are verified (see logging-mandate.md)
- [ ] Code Completion Mandate items are verified (see code-completion-mandate.md)
- [ ] No console.log() / debugger statements remain — all logging uses structured logger
- [ ] No secrets or credentials in code
- [ ] Error paths are handled (not just happy path)
- [ ] Input validation is performed at system boundaries
- [ ] Public APIs / functions have documentation comments

The Developer must complete this checklist before marking the task as "In Review" and moving to Step 7 (Code Review).

---

## 13. Definition of Done

**Purpose:** Define the gates a task must pass to be considered complete.

A task is Done when:

1. [ ] All Acceptance Criteria pass
2. [ ] Code Review is approved (no Critical/Major findings unresolved)
3. [ ] Security Review is approved (no Critical/High findings unresolved)
4. [ ] Testing gate is passed (QA Go recommendation)
5. [ ] All Implementation Checklist items are verified
6. [ ] All linked tasks in Dependencies are resolved
7. [ ] No new lint or type errors introduced

---

## 14. Handoff Checklist

**Purpose:** Ensure the task is complete and ready for the Developer before it leaves the Architect.

The Architect must self-verify every item before handoff:

- [ ] Task ID follows TASK-NNN format
- [ ] Title is 10 words or fewer
- [ ] Description clearly states what needs to be done
- [ ] Input references exist for all required source documents
- [ ] Expected Output lists all deliverables with file paths
- [ ] Every Acceptance Criterion is binary and verifiable
- [ ] Every AC traces to a PRD requirement or ADR
- [ ] Technical Requirements reference specific ADRs or Rules
- [ ] Dependencies are complete and correctly ordered
- [ ] Priority is assigned based on dependency graph
- [ ] Complexity estimate is reasonable
- [ ] Risks are identified with mitigation strategies
- [ ] Implementation Checklist includes all relevant Rule items
- [ ] Definition of Done is complete

If any item is unchecked, the task is not ready for implementation.

---

# Section Order

Sections must appear in the order defined above. This ensures:

1. Developers can reliably locate information across tasks
2. Reviewers can compare tasks against a predictable structure
3. Automated tooling can parse tasks consistently

---

# Output Format

Markdown.

All sections are required. If a section does not apply (e.g. no risks), write "Not applicable" with a one-sentence explanation — never omit a section.

---

# Quality Gates

The Task must pass three gates:

1. **Architect Self Review:** Architect verifies the Handoff Checklist before the task is assigned to a Developer
2. **Developer Acceptance:** Developer confirms the task contains sufficient information to start implementation (or requests clarification)
3. **Completion Gate:** All 7 Definition of Done items are verified before the task is closed

A task that fails any gate must be revised and resubmitted.

---

# Versioning Policy

Task Contract versions track the AES standard version, not individual task versions:

- **v0.5.0:** First detailed version with section-level requirements, Handoff Checklist, Implementation Checklist, and Quality Gates
- Previous: v0.1.0 (lightweight, no section-level requirements)
