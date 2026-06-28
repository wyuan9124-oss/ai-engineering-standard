# Test Report Contract

Version: 0.5.0

---

# Purpose

Define the minimum required structure and quality bar for a Test Report.

Every test report produced in AES must comply with this contract. The Test Report is the final verification gate before release. It provides evidence that the feature works as specified and no regressions were introduced.

---

# Required Sections

## 1. Test Metadata

**Purpose:** Establish test identity and audit trail.

Must include:

- Test report ID (format: TEST-NNN)
- QA Engineer role (QA)
- Date of testing
- Feature/Task reference
- Test environment (runtime version, OS, browser if applicable)
- Test status (In Progress / Completed)

Must NOT include:

- Developer notes or implementation details
- Code snippets

---

## 2. Summary

**Purpose:** Provide a one-paragraph overview of test results for stakeholders.

Must include:

- Overall result: Pass / Pass with Issues / Fail
- Total acceptance criteria tested
- Total defects found (by severity)
- Release recommendation: Go / No-Go / Go with Conditions
- One-sentence justification for the recommendation

Must NOT include:

- Detailed defect descriptions (put them in §4)
- Test data or configuration details

---

## 3. Acceptance Criteria Verification

**Purpose:** Prove that every acceptance criterion from the PRD has been tested.

For EACH acceptance criterion from the PRD:

| Field | Description |
|-------|-------------|
| **AC ID** | Reference to the AC from the PRD |
| **Description** | The acceptance criterion being tested |
| **Result** | Pass / Fail / Blocked |
| **Evidence** | What was observed. Log excerpt, test output, or description. |
| **Notes** | Additional context |

Must include:

- Every AC from the PRD must have a row. No AC may be skipped.
- Each result must have evidence. "Assumed to work" is not acceptable.
- Blocked ACs must explain what dependency is blocking them.

---

## 4. Defects Found

**Purpose:** Track every defect discovered during testing.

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
| **Environment** | Where was this observed? |
| **Status** | Open / Fixed / Won't Fix / Deferred |

Must NOT include:

- Defects without reproduction steps
- Multiple defects in a single entry
- Speculative defects not confirmed by testing

Severity definitions:

| Severity | Definition |
|----------|------------|
| **Blocker** | Prevents further testing. Feature cannot be verified. |
| **Critical** | Feature does not meet core acceptance criteria. |
| **Major** | Feature partially broken, workaround exists. |
| **Minor** | Cosmetic or edge case, non-blocking. |
| **Trivial** | Documentation, formatting, or suggestion. |

---

## 5. Non-Functional Verification

**Purpose:** Verify that the feature meets measurable NFR targets from the PRD.

For each testable NFR from the PRD:

| NFR ID | Description | Target | Actual | Result |
|--------|-------------|--------|--------|:------:|
| NFR-P001 | Login response time | < 500ms p95 | 320ms p95 | ✅ Pass |

Must include:

- Every NFR from the PRD that can be tested in the current environment
- If an NFR cannot be tested, explicitly state why and what would be needed
- Actual measurements where applicable

Must NOT include:

- NFRs that belong to infrastructure (e.g., "99.9% uptime" — tested in production, not here)
- Subjective assessments without measurements

---

## 6. Regression Check

**Purpose:** Verify that the new feature did not break existing functionality.

Must include:

- What existing features were tested for regression
- Any regressions found (reference defect IDs)
- If no regression testing was performed, state why

Format:

```
- Login flow: All existing tests pass (15/15)
- Password reset flow: All existing tests pass (8/8)
- Email service: 1 regression found (DEF-003: email format changed)
```

---

## 7. Exploratory Testing Notes

**Purpose:** Capture findings from testing beyond the defined acceptance criteria.

May include:

- Areas explored beyond the acceptance criteria
- Edge cases tested
- Usability observations
- Performance observations
- Concerns that don't fit into the defect tracking structure

Must NOT include:

- Confirmed defects (put them in §4)
- Speculative issues without evidence

---

## 8. Conclusion

**Purpose:** Provide an unambiguous release recommendation.

Must include:

- Release recommendation: one of:
  - **Go** — All ACs pass, no blockers, no Critical defects
  - **Go with Conditions** — Specific known issues accepted. List conditions.
  - **No-Go** — Blockers exist. Feature is not ready for release.
- List of conditions (if "Go with Conditions")
- QA Engineer signature (role-based acknowledgment)

Must NOT include:

- Ambiguous recommendations ("maybe", "probably")
- Recommendations without supporting evidence from §2-7

---

# Section Order

Sections must appear in the order defined above. This ensures:

1. Readers can reliably locate information across test reports
2. Automated comparisons between features are possible

---

# Output Format

Markdown.

All sections are required. If a section does not apply, write "Not applicable" with a one-sentence explanation — never omit a section.

---

# Quality Gates

The Test Report must pass three gates:

1. **AC Coverage Gate:** Every PRD acceptance criterion must have a corresponding row in §3. No AC may be skipped without documented justification.
2. **Defect Resolution Gate:** No Blocker or Critical defects may remain unresolved. Major defects must have a documented remediation plan.
3. **Release Recommendation Gate:** The recommendation must be unambiguous (Go / No-Go / Go with Conditions). An ambiguous recommendation is treated as No-Go.

---

# Versioning Policy

- **v0.5.0:** First detailed version with section-level Purpose, Must Include/Must NOT Include rules, Section Order enforcement, and Quality Gates
- Previous: v0.4.0 (basic structure, no section-level requirements)
