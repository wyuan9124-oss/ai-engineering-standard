# Review Contract

Version: 0.4.0

---

# Purpose

Define the minimum required structure and quality bar for a Code Review Report.

Every review produced in AES must comply with this contract. The review is a mandatory gate between Implementation and Security Review.

---

# Required Sections

## 1. Review Metadata

Must include:

- Review ID
- Reviewer role
- Date of review
- Feature/Task reference
- Review status (In Progress / Completed)

---

## 2. Scope

List what was reviewed:

- Files or modules reviewed
- Tasks covered
- What was NOT reviewed (if applicable) and why

---

## 3. Findings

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

---

## 4. Summary

- Total findings by severity
- Overall assessment: Approve / Approve with Comments / Request Changes
- Whether a re-review is required after fixes

---

## 5. Reviewer Notes

Free-form notes for the Developer:

- Patterns noticed across multiple files
- Positive observations (what was done well)
- Suggestions for future improvements beyond this feature

---

# Output Format

Markdown.

---

# Quality Requirements

- Every finding must be actionable (the Developer must know exactly what to change).
- Every finding must cite the standard being violated (AES Rule, Architecture Document, or contract).
- Severity classification must follow the definitions in roles/reviewer.md.
