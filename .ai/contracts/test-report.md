# Test Report Contract

Version: 0.4.0

---

# Purpose

Define the minimum required structure and quality bar for a Test Report.

Every test report produced in AES must comply with this contract. The Test Report is the final verification gate before release — it is the evidence that the feature works as specified.

---

# Required Sections

## 1. Test Metadata

Must include:

- Test report ID
- QA Engineer role
- Date of testing
- Feature/Task reference
- Test environment (version, browser, device, OS)
- Test status (In Progress / Completed)

---

## 2. Summary

One-paragraph summary of:

- Overall result: Pass / Pass with Issues / Fail
- Total acceptance criteria tested
- Total defects found (by severity)
- Release recommendation: Go / No-Go / Go with Conditions

---

## 3. Acceptance Criteria Verification

For EACH acceptance criterion from the PRD:

| Field | Description |
|-------|-------------|
| **AC ID** | Reference to the AC from the PRD |
| **Description** | The acceptance criterion being tested |
| **Result** | Pass / Fail / Blocked |
| **Evidence** | What was observed. Screenshot, log excerpt, or description. |
| **Notes** | Additional context (e.g. "Pass on Chrome, blocked on Safari — see DEF-003") |

Every AC must have a row. No AC may be skipped.

---

## 4. Defects Found

Each defect must include:

| Field | Description |
|-------|-------------|
| **ID** | Unique defect ID (e.g. DEF-001) |
| **Severity** | Blocker / Critical / Major / Minor / Trivial |
| **AC Reference** | Which AC does this defect relate to? |
| **Description** | What is the defect? |
| **Reproduction Steps** | Step-by-step instructions to reproduce |
| **Expected Behavior** | What should happen? |
| **Actual Behavior** | What actually happens? |
| **Environment** | Where was this observed? (Browser, OS, device) |
| **Status** | Open / Fixed / Won't Fix / Deferred |

---

## 5. Non-Functional Verification

For each testable NFR from the PRD:

| NFR ID | Description | Target | Actual | Result |
|--------|-------------|--------|--------|:---:|
| NFR-P001 | Login response time | < 500ms p95 | 320ms p95 | Pass |

If an NFR cannot be tested in the current environment, state why.

---

## 6. Regression Check

Summary of regression testing:

- What existing features were tested?
- Any regressions found?
- If no regression testing was performed, state why.

---

## 7. Exploratory Testing Notes

- Areas explored beyond the acceptance criteria
- Edge cases tested
- Usability observations
- Performance observations
- Any concerns that don't fit into the defect tracking structure

---

## 8. Conclusion

- Release recommendation: **Go** (all ACs pass, no blockers) / **No-Go** (blockers exist) / **Go with Conditions** (specific known issues accepted)
- List of conditions for "Go with Conditions"
- QA Engineer signature (role-based acknowledgment)

---

# Output Format

Markdown.

---

# Quality Requirements

- Every acceptance criterion must be verified with evidence. No "assumed to work."
- Every defect must have reproduction steps. "It doesn't work sometimes" is not actionable.
- Severity classification must follow the definitions in roles/qa.md.
- The release recommendation must be unambiguous.
