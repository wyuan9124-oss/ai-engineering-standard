# Playbook: Code Review

Version: 0.3.0

---

## Goal

Review implementation code for correctness, maintainability, and AES compliance.

---

## Prerequisites

- Completed implementation (source code + tests)
- Architecture Document
- Task Document(s)
- PRD (for context on requirements)

---

## Review Dimensions

### 1. Correctness

- Does the code do what the task requires?
- Are edge cases handled?
- Are error cases handled appropriately?
- Is there any dead code or unreachable logic?

### 2. Contract Compliance

- Does the implementation follow the Architecture Document?
- Are all acceptance criteria met?
- Are there any undocumented deviations from the design?

### 3. Maintainability

- Are names clear and descriptive?
- Is the code structured logically?
- Are functions/modules appropriately sized?
- Are there any obvious simplifications possible?

### 4. Security

- Are inputs validated?
- Are secrets handled properly?
- Are there any obvious injection vulnerabilities?
- Is authentication/authorization correctly implemented?

### 5. Testing

- Do tests cover the happy path?
- Do tests cover error cases?
- Do tests cover edge cases?
- Are tests readable and maintainable?

---

## Steps

### 1. Read the Context

- Read the relevant task(s).
- Read the architecture sections that apply.
- Understand what the code is supposed to do BEFORE reading the code.

### 2. Review the Code

- Read the diff or full files.
- Take notes on findings.
- Categorize findings: Critical / Major / Minor / Suggestion.

### 3. Write Review Report

Use `contracts/review.md` structure:

- Summary
- Findings by category
- Overall assessment (Approve / Approve with Comments / Request Changes)

### 4. Deliver Review

- Share the review report with the Developer.
- Be specific about what needs to change.
- Reference the contract or principle being violated.

---

## Review Principles

- **Be Specific:** "This function is too long" → "This function has 47 lines; consider extracting the validation logic (lines 15-28) into a separate function."
- **Cite Standards:** Reference AES Constitution principles, contracts, or templates when applicable.
- **Distinguish Severity:** Critical (must fix before merge) vs. Suggestion (consider improving).
- **Ask, Don't Assume:** If something looks odd but might be intentional, ask rather than assuming it's wrong.
