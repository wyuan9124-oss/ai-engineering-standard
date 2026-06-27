# Documentation Rules

Version: 0.4.0
Tier: 2 — Contextual Principle
Priority: P5 — Consistency
Activation: When writing, updating, or reviewing documentation

---

# Purpose

Define documentation standards that ensure project knowledge is accessible, maintainable, and useful.

Documentation that is out of date is worse than no documentation — it actively misleads.

---

# Principles

## D1: Code Shows WHAT, Comments Explain WHY

Code should be self-documenting for the "what." Comments exist only to explain the "why."

```
✅ // Workaround: The v2 API returns timestamps in seconds, but v3 expects milliseconds.
   const timestamp = apiV2Timestamp * 1000;

❌ // Convert timestamp to milliseconds
   const timestamp = apiV2Timestamp * 1000;
```

**AI agent rule:** Before writing a comment, ask: "Can I make the code so clear that this comment is unnecessary?" If yes, improve the code instead. If the comment explains something non-obvious (a business rule, a workaround, an edge case), write it.

---

## D2: Document with the Code

Documentation MUST live as close to the code as possible.

| Documentation Type | Location |
|--------------------|----------|
| Function usage | JSDoc/docstring on the function |
| Module overview | README in the module directory |
| Architecture decisions | ADR in `docs/adr/` |
| Project setup | Root README.md |
| API reference | Generated from code annotations |

Avoid separate "docs/" folders that drift from the code. If documentation must be separate, add a comment in the code pointing to the documentation.

---

## D3: Keep Documentation Alive

Documentation MUST be updated when the code changes.

- If a PR changes behavior, the corresponding documentation is part of the same PR.
- If a PR adds a new feature, the README or relevant doc is updated in the same PR.
- Outdated documentation is a bug. Report it like any other bug.

**AI agent rule:** When modifying a function, check whether its documentation is still accurate. If not, update the documentation as part of the change. Do not leave documentation updates "for later."

---

## D4: README-Driven Development

Every project and every major module MUST have a README that answers:

1. What does this do? (One sentence)
2. How do I set it up? (Commands that work)
3. How do I run tests? (Exact command)
4. What are the key dependencies?
5. Where is the documentation for deeper topics?

**AI agent rule:** If you create a new directory with source code, add a README.md. A directory without a README is a directory whose purpose is unknown.

---

## D5: Architecture Decision Records (ADR)

Significant technical decisions MUST be recorded as ADRs.

ADR format:
```markdown
# ADR-XXX: [Title]

**Status:** Proposed / Accepted / Deprecated / Superseded

**Date:** YYYY-MM-DD

## Context

[What problem are we solving? What constraints exist?]

## Decision

[What did we decide? Be specific.]

## Alternatives Considered

[What else did we evaluate? Why was it rejected?]

## Consequences

[What becomes easier? What becomes harder? What are the risks?]
```

ADRs are stored in `docs/adr/` and numbered sequentially.

---

## D6: No Dead Documentation

Dead documentation MUST be removed or clearly marked as deprecated.

- If a document is no longer relevant, delete it. Git history preserves the old version.
- If a document is being phased out, add a prominent deprecation notice at the top with a pointer to the replacement.
- Never leave documentation in an "I don't know if this is still true" state.

---

# Documentation Checklist

Before completing any task that changes behavior, the AI agent MUST verify:

- [ ] Code comments explain WHY, not WHAT
- [ ] Function-level documentation is updated
- [ ] README is updated if setup/usage changed
- [ ] ADR is written for significant technical decisions
- [ ] No documentation is left in an "unknown accuracy" state

---

# References

- AES Constitution Principle 7 (Explicit Decisions)
- AES Constitution Principle 11 (Appropriate Detail)
- Write The Docs: https://www.writethedocs.org/guide/
- Inspired by [awesome-agv documentation-principles.md](https://github.com/irahardianto/awesome-agv)
