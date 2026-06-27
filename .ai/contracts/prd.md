# Product Requirement Document Contract

Version: 0.3.0

---

# Purpose

Define the minimum required structure and quality bar for a Product Requirement Document (PRD).

Every PRD produced in AES must comply with this contract before it is handed off to the Architect.

This contract exists to prevent the Architect from spending effort on identifying missing information that should have been captured by the Product Manager.

---

# Required Sections

## 1. Document Information

**Purpose:** Establish document identity and audit trail.

Must include:

- Document version (semantic, e.g. 1.0.0)
- Date of last update
- Author role (Product Manager)
- Status (Draft / In Review / Approved)

---

## 2. Overview

**Purpose:** Provide a one-paragraph summary that any stakeholder can understand.

Must answer:

- What is being built?
- Who is it for?
- Why does it matter?

Maximum length: 5 sentences. If it takes longer to explain, the scope may be too broad.

---

## 3. Business Goal

**Purpose:** Connect the feature to measurable business outcomes.

Must include:

- The business objective this feature serves
- How success will be measured (metric + target)
- The expected impact if the feature is NOT built

Must NOT include:

- Technical implementation details
- Architecture decisions

---

## 4. Problem Statement

**Purpose:** Describe the user problem being solved, independent of any solution.

Must answer:

- What problem do users have today?
- How do users currently work around this problem?
- What is the cost or pain of the status quo?

Must NOT describe the solution. If the problem statement mentions a specific feature or technology, it is not a problem statement — it is a solution statement.

---

## 5. Scope

**Purpose:** Draw a clear boundary around what is included and excluded.

### In Scope

Must list:

- Features and capabilities included
- User types / personas covered
- Platforms / environments covered

### Out of Scope

Must list:

- Features explicitly excluded (to prevent scope creep)
- User types explicitly excluded
- Known future work that is intentionally deferred

Every item in Out of Scope must have a reason (e.g. "deferred to v2", "belongs to another team").

---

## 6. Functional Requirements

**Purpose:** Define what the system must do, in verifiable terms.

Each functional requirement must be:

- **Singular:** One requirement per statement
- **Testable:** A tester can determine whether it is met
- **Unambiguous:** No reasonable person would interpret it differently

Format: `FR-XXX: [Condition] → [Action] → [Expected Result]`

Example: `FR-001: When a user submits valid email + password credentials, the system authenticates the user and issues a session token.`

Must NOT include:

- How the requirement is implemented
- Technology choices
- API design details

---

## 7. Business Rules

**Purpose:** Define constraints and logic that come from the business domain, not from technical design.

Examples of valid business rules:

- "A user account is locked after 5 consecutive failed login attempts."
- "Discount codes cannot be combined on a single order."
- "Users under 13 require parental consent."

Examples of what does NOT belong here (these are Architecture decisions):

- "Use bcrypt for password hashing."
- "Store sessions in Redis."
- "Implement rate limiting with a sliding window algorithm."

Each business rule must cite its source (regulation, policy, stakeholder decision).

---

## 8. User Stories

**Purpose:** Describe user interactions in a structured, role-based format.

Format: `As a [specific user type], I want [specific action], so that [specific value].`

Each user story must:

- Identify a real user type (not "as a user" — be specific)
- Describe a single interaction
- State the value or motivation

Group user stories by user type or feature area.

Must NOT include:

- Implementation details in the "so that" clause
- Technical user stories (these belong in Architecture)

---

## 9. Non-Functional Requirements

**Purpose:** Define quality attributes the system must satisfy.

Must cover at minimum:

- **Performance:** Response time targets, throughput expectations
- **Security:** Authentication, authorization, data protection requirements
- **Reliability:** Availability targets, recovery expectations
- **Usability:** Accessibility, user experience expectations
- **Compatibility:** Browser, device, or platform requirements

Each NFR must be measurable. "The system should be fast" is not acceptable. "The system must respond to login requests within 500ms at p95" is acceptable.

Must NOT include:

- How NFRs will be achieved (e.g. "use CDN for performance")
- Technology-specific solutions

---

## 10. Acceptance Criteria

**Purpose:** Define the conditions that must be met for the feature to be considered complete.

Each acceptance criterion must be:

- **Binary:** Pass or fail — no partial or subjective criteria
- **Verifiable:** Can be checked by a tester without access to source code
- **Complete:** Collectively cover all functional requirements

Format: `AC-XXX: Given [precondition], when [action], then [expected outcome].`

Example: `AC-001: Given a registered user with valid credentials, when they submit the login form, then they are redirected to the dashboard within 2 seconds.`

---

## 11. Risks

**Purpose:** Identify what could go wrong, before it goes wrong.

Each risk must include:

- Description of the risk
- Likelihood (Low / Medium / High)
- Impact (Low / Medium / High)
- Mitigation strategy

Focus on:

- Business risks (adoption, regulatory, timeline)
- User risks (confusion, data loss, privacy)
- Dependency risks (third-party services, other teams)

Must NOT include:

- Technical implementation risks (these belong in the Architecture Document)

---

## 12. Dependencies

**Purpose:** Identify external factors the feature depends on.

Each dependency must include:

- What is depended on (system, team, service, decision)
- Why it is needed
- What happens if the dependency is not met
- Current status of the dependency (available / in progress / at risk)

---

## 13. Assumptions

**Purpose:** Make every unverified belief explicit and reviewable.

Each assumption must include:

- What is being assumed
- Why it is being assumed (what information is missing)
- What happens if the assumption is wrong
- Who should validate this assumption

Format: `ASM-XXX: We assume [X]. Reason: [Y]. If wrong: [Z]. Validated by: [Role].`

If no assumptions exist, write "No assumptions. All information has been verified." — never leave this section blank.

---

## 14. Open Questions

**Purpose:** Track unresolved questions that may affect scope, timeline, or design.

Each question must include:

- The question itself
- Why it matters (what decision depends on the answer)
- Who can answer it
- Deadline for resolution (if applicable)

All open questions must be resolved before the PRD is handed to the Architect. If a question cannot be resolved, it must be converted into a documented Assumption.

---

## 15. Handoff Checklist

**Purpose:** Ensure the PRD is complete before it reaches the Architect.

The Product Manager must self-verify every item before handoff:

- [ ] Document Information is complete
- [ ] Business Goal is measurable
- [ ] Problem Statement does not describe a solution
- [ ] Scope explicitly lists In Scope and Out of Scope items
- [ ] Every Functional Requirement is singular and testable
- [ ] Business Rules cite their source
- [ ] User Stories follow the "As a / I want / So that" format
- [ ] Every NFR has a measurable target
- [ ] Every Acceptance Criterion is binary and verifiable
- [ ] Every Risk has a mitigation strategy
- [ ] Every Dependency has a status
- [ ] Every Assumption has a validation owner
- [ ] All Open Questions are resolved or converted to Assumptions
- [ ] No technical implementation details are present
- [ ] No technology choices are specified

If any item is unchecked, the PRD is not ready for Architecture review.

---

# Section Order

Sections must appear in the order defined above. This ensures:

1. Readers understand the context before the details
2. Reviewers can reliably locate information
3. Automated tooling can parse documents predictably

---

# Output Format

Markdown.

All sections are required. If a section does not apply, write "Not applicable" with a one-sentence explanation — never omit a section.

---

# Quality Gates

The PRD must pass three gates:

1. **PM Self Review:** Product Manager verifies the Handoff Checklist
2. **Architect Review:** Architect confirms the PRD contains sufficient information to begin Architecture Design
3. **Stakeholder Approval:** Business stakeholders confirm the PRD accurately reflects their intent

A PRD that fails any gate must be revised and resubmitted.
