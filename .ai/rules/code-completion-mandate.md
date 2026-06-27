# Code Completion Mandate

Version: 0.4.0
Tier: 1 — Always-On Mandate
Priority: P2 — Completion & Observability

---

# Purpose

Define the minimum standard for "code is complete."

An AI agent must not hand off code that fails any item in this mandate. "It works on my machine" is not completion. "The tests pass" is the starting point, not the finish line.

---

# Completion Workflow

Every implementation task must follow this sequence:

```
Generate → Validate → Remediate → Verify → Deliver
```

No step may be skipped. If a step fails, go back to the previous step.

---

## Step 1: Generate

Write the implementation.

Rules:
- Follow the Architecture Document. Do not deviate without discussion.
- Follow all applicable AES Rules.
- Write tests alongside code, not after.

---

## Step 2: Validate

Self-review the implementation against:

- [ ] All acceptance criteria from the Task Document are met
- [ ] All functional requirements from the PRD are addressed
- [ ] Security Mandate compliance check is complete
- [ ] No hardcoded values that should be configurable
- [ ] No debug code, commented-out blocks, or TODO markers without a tracking issue ID
- [ ] Error handling covers all expected failure modes
- [ ] Edge cases are handled (empty input, null values, boundary values)

---

## Step 3: Remediate

Fix every issue found in Step 2.

Rules:
- Do not "defer" issues without documenting them explicitly
- If an issue requires architecture discussion, escalate to the Architect — do not silently work around it
- Re-run tests after each fix

---

## Step 4: Verify

Run the full verification suite:

```bash
# Type checking (if applicable)
# Linting
# Unit tests
# Integration tests (if applicable)
```

All must pass. Zero warnings is the target. Warnings that are accepted must have a documented reason.

---

## Step 5: Deliver

The implementation is ready for handoff when:

- [ ] All tests pass
- [ ] All acceptance criteria are met
- [ ] Security compliance check is complete
- [ ] No known defects remain
- [ ] Code is self-documenting (function names explain WHAT, comments explain WHY)
- [ ] The Task Document is updated with implementation notes if needed

---

# What AI Agents MUST NOT Do

| Forbidden Action | Because |
|---|---|
| Hand off code that doesn't compile | Wastes reviewer time |
| Skip tests because "the change is simple" | Simple changes cause the most surprising bugs |
| Leave debug logs in production code | Leaks information, wastes resources |
| Comment out failing tests instead of fixing them | Hides problems, erodes test suite trust |
| Add "TODO" without a tracking issue ID | TODOs without IDs are never done |
| Commit generated code without review | Generated code can contain subtle errors |

---

# Language-Specific Completion Standards

The generic validation above applies to all languages. For language-specific standards (linting, formatting, testing commands), refer to the project's tool configuration files (`package.json` scripts, `Makefile`, `pyproject.toml`, etc.).

The AI agent MUST read the project's tool configuration before starting implementation. Do not assume tools or commands.

---

# References

- AES Constitution Principle 3 (Contract First): Implementation must conform to the Task Contract.
- Inspired by [awesome-agv code-idioms-and-conventions.md](https://github.com/irahardianto/awesome-agv) completion workflow.
