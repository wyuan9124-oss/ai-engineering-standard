# Playbook: Learning & Improvement

Version: 0.3.0

---

## Goal

Systematically learn from each AES project execution and feed findings back into AES improvement.

This playbook implements Principle 9 (Continuous Validation) and Principle 12 (Traceability) from the AES Constitution.

---

## Prerequisites

- Completed project or feature that followed AES workflows
- Access to all artifacts (PRD, Architecture, Tasks, Code, Test Report)

---

## Steps

### 1. Collect Artifacts

Gather all documents produced during the project:

- Requirement
- PRD
- Architecture Document
- Task Documents
- Source Code
- Review Reports
- Test Reports
- Release Notes

### 2. Review Each Stage

For each stage in the workflow, ask:

| Question | Example Finding |
|----------|----------------|
| Was the role boundary respected? | "PM proposed bcrypt — boundary violation" |
| Was the contract sufficient? | "Architecture Contract didn't require data flow diagram — added confusion" |
| Was the template helpful? | "PRD Template was clear and easy to follow" |
| Were assumptions documented? | "3 assumptions made but only 1 was documented" |
| Was handoff clear? | "Architect had to ask 5 clarifying questions before starting" |

### 3. Write Validation Report

Save as `validation/<project-name>-report.md`.

Structure:

- Project summary
- Stage-by-stage assessment
- Issues found (categorized by severity)
- What worked well
- What needs improvement
- Recommendations for AES evolution

### 4. Identify AES Improvements

From the validation report, extract:

- Contract improvements needed?
- Template improvements needed?
- Role definition improvements needed?
- Workflow improvements needed?
- New playbooks needed?

### 5. Propose Changes

For each proposed change, document:

- **Why:** What problem was observed?
- **Evidence:** Which project/validation revealed it?
- **Risk:** What could go wrong if changed?
- **Migration Impact:** What existing documents need updating?

### 6. Implement Improvements

- Update the relevant AES document (contract, template, role, workflow).
- Record the change in `validation/AES-Change-Log.md`.
- Reference the validation report as evidence.

---

## Change Log Format

Every AES change must be recorded in `validation/AES-Change-Log.md`:

```
## [Date] - [Change Description]

**Source:** [validation report reference]
**Why:** [problem observed]
**What Changed:** [specific document and section]
**Migration:** [what existing projects need to do]
```

---

## Notes

- Do not change AES without validation evidence. Opinion is not evidence.
- A single project may not reveal all issues — patterns across multiple projects are stronger evidence.
- When in doubt whether a finding justifies a change, discuss before modifying AES standards.
