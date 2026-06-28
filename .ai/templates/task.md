# Development Task

## 1. Document Information

| Field | Value |
|-------|-------|
| Task ID | TASK-NNN |
| Version | 1.0.0 |
| Date | YYYY-MM-DD |
| Author | Architect |
| Status | Draft |

---

## 2. Title

Task Title (Component)

---

## 3. Description

What needs to be done and why. Maximum 5 sentences.

---

## 4. Input

| Source Document | Relevant Section | What to Extract |
|-----------------|-----------------|-----------------|
| prd.md | §6 Functional Requirements | FR-00X: ... |
| architecture.md | §X Component Design | Component interface and data flow |

---

## 5. Expected Output

- `path/to/file.ts` (NEW) — Description of the file's contents
- `path/to/test.test.ts` (NEW) — Test coverage for all Acceptance Criteria

---

## 6. Acceptance Criteria

`AC-001: Given [precondition], when [action], then [expected outcome].`

Trace to: FR-00X

`AC-002: Given [precondition], when [action], then [expected outcome].`

Trace to: ADR-NNNN

---

## 7. Technical Requirements

| Requirement | Source | Verification |
|-------------|--------|--------------|
| [Constraint description] | [ADR / Rule reference] | [Code review / Linter / Test] |

---

## 8. Dependencies

| Dependency | Type | Impact if Unmet |
|------------|------|-----------------|
| TASK-NNN | Task | Cannot start until upstream task completes |
| [module name] | Module | Feature cannot function without this module |

---

## 9. Priority

[Critical / High / Medium / Low]

---

## 10. Complexity

[XS / S / M / L / XL]

---

## 11. Risks

| Risk | Likelihood | Impact | Mitigation | Owner |
|------|:---:|:---:|------------|-------|
| [Description] | L / M / H | L / M / H | [Strategy] | [Role] |

---

## 12. Implementation Checklist

- [ ] Code compiles without errors
- [ ] All Acceptance Criteria are covered by tests
- [ ] All tests pass
- [ ] All Technical Requirements are satisfied
- [ ] Security Mandate items are verified
- [ ] Logging Mandate items are verified
- [ ] Code Completion Mandate items are verified
- [ ] No console.log / debugger statements remain
- [ ] No secrets or credentials in code
- [ ] Error paths are handled
- [ ] Input validation is performed at system boundaries
- [ ] Public APIs / functions have documentation comments

---

## 13. Definition of Done

- [ ] All Acceptance Criteria pass
- [ ] Code Review approved
- [ ] Security Review approved
- [ ] QA gate passed
- [ ] Implementation Checklist verified
- [ ] Dependencies resolved
- [ ] No new lint or type errors

---

## 14. Handoff Checklist (Architect)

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
