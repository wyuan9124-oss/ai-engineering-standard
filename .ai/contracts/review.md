# Review Report Contract

Version: 0.5.0

---

# Purpose

Define the minimum required structure and quality bar for a Code Review Report.

Every review produced in AES must comply with this contract. The review is a mandatory gate between Implementation and Security Review. This contract ensures findings are actionable, classified by severity, and traceable to specific standards.

---

# Required Sections

## 1. Review Metadata

**Purpose:** Establish review identity and audit trail.

Must include:

- Review ID (format: REV-NNN)
- Reviewer role (Reviewer)
- Date of review
- Feature/Task reference (Task ID or feature name)
- Review status (In Progress / Completed)

Must NOT include:

- Implementation details that should be in the code
- Personal opinions about the Developer

---

## 2. Scope

**Purpose:** Define what was reviewed and what was intentionally excluded.

Must include:

- Files or modules reviewed (with file paths)
- Tasks covered (Task IDs)
- What was NOT reviewed and why (if anything was excluded)

Format:

```
- `src/services/token-service.ts` — Full review
- `tests/token-service.test.ts` — Full review
- `src/utils/helpers.ts` — Not reviewed (out of scope for this task)
```

Must NOT include:

- Code snippets longer than 3 lines
- Detailed analysis of files not in scope

---

## 3. Findings

**Purpose:** List every issue found during review, classified by severity and category.

Each finding must include:

| Field | Description |
|-------|-------------|
| **ID** | Unique finding ID (e.g. REV-001) |
| **Severity** | Critical / Major / Minor / Suggestion |
| **Category** | Correctness / Security / Architecture Conformance / Maintainability / Test Quality / Completeness |
| **Location** | File path and line range |
| **Description** | What is the issue? Be specific. |
| **Impact** | What happens if this is not fixed? |
| **Recommendation** | What should be done instead? |

Must NOT include:

- Unactionable observations ("this could be better" without specifics)
- Style preferences not backed by AES Rules
- Unconfirmed hypotheses phrased as findings

Severity definitions:

| Severity | Definition | Action |
|----------|------------|--------|
| **Critical** | Bug that causes data loss, security breach, or incorrect results | Must fix before approval |
| **Major** | Design issue, missing error handling, or architecture deviation | Must fix before approval |
| **Minor** | Naming, structure, or style that reduces maintainability | Should fix; do not block |
| **Suggestion** | Optional improvement | Consider; do not block |

---

## 4. Summary

**Purpose:** Provide a concise overview of review results and the overall verdict.

Must include:

- Total findings by severity (Critical / Major / Minor / Suggestion)
- Overall assessment: one of:
  - **Approve** — No issues. Code is ready for Security Review.
  - **Approve with Comments** — Minor issues or suggestions. Non-blocking.
  - **Request Changes** — Critical or Major findings. Must be fixed and re-reviewed.
- Whether a re-review is required after fixes

Must NOT include:

- New findings not listed in §3
- Vague assessments like "looks okay" without specific reasoning

---

## 5. Reviewer Notes

**Purpose:** Capture patterns, positive observations, and future suggestions.

Free-form notes:

- Patterns noticed across multiple files
- Positive observations (what was done well)
- Suggestions for future improvements beyond this feature

Must NOT include:

- Issues that should be findings (put them in §3)
- Personal criticism

---

# Section Order

Sections must appear in the order defined above. This ensures:

1. Readers can reliably locate information across reviews
2. Automated tooling can parse reviews consistently

---

# Output Format

Markdown.

All sections are required. If a section does not apply (e.g., no positive observations in Reviewer Notes), write "Not applicable" with a one-sentence explanation — never omit a section.

---

# Quality Gates

The Review must pass three gates:

1. **Finding Classification Gate:** Every finding must have a severity, category, location, and recommendation. Incomplete findings are not findings — they are notes.
2. **Finding Resolution Gate:** All Critical and Major findings must be resolved (fixed and verified) before the code moves to Security Review.
3. **Handoff Gate:** The review report must be delivered to the Security Engineer (Step 8) before Security Review begins. No code may skip review and proceed directly to Security.

---

# Versioning Policy

- **v0.5.0:** First detailed version with section-level Purpose, Must Include/Must NOT Include rules, Section Order enforcement, and Quality Gates
- Previous: v0.4.0 (basic structure, no section-level requirements)
