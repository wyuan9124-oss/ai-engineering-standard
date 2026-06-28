# Rule Priority

Version: 0.4.0
Tier: 1 — Always-On Mandate

---

# Purpose

Define the conflict resolution order when multiple AES Rules apply to the same situation.

When two rules conflict, the higher-priority rule wins. No exceptions.

---

# Priority Hierarchy

| Priority | Rule Category | Principle |
|:---:|---|---|
| **P0** | Security | Security always wins. If a choice is between "secure" and anything else, choose secure. |
| **P1** | Safety & Correctness | Code must not lose data, corrupt state, or produce incorrect results. |
| **P2** | Completion & Observability | Every operation must be traceable. Logging, error reporting, and monitoring are non-negotiable. |
| **P3** | Testability | Code that cannot be tested cannot be trusted. Design for testability before optimizing for performance. |
| **P4** | Maintainability | Code is read more than written. Clarity beats cleverness. |
| **P5** | Consistency | Follow project conventions. Deviations require explicit justification. |
| **P6** | Performance | Optimize only after measuring. Premature optimization is a bug, not a feature. |
| **P7** | Brevity | Less code is better — but never at the cost of P0-P6. |

---

# Conflict Resolution Rules

## Rule 1: Higher Priority Always Wins

When a P0 rule and a P3 rule both apply, follow P0. No compromise.

Example:
- Security Mandate (P0) says "validate all input"
- Performance rule (P6) says "reduce overhead"
- Resolution: Validate all input. Performance is secondary.

## Rule 2: Explicit Overrides General

A rule that explicitly addresses a specific case overrides a general rule.

Example:
- General rule: "Use snake_case for all identifiers"
- Specific rule: "Use camelCase for API response fields (to match client expectations)"
- Resolution: Use camelCase for API response fields.

## Rule 3: Newer Rule Overrides Older Rule (with Evidence)

When two rules at the same priority level conflict and the newer rule was introduced with validation evidence, the newer rule wins.

If neither has evidence, flag the conflict as an Open Question.

## Rule 4: When Uncertain, Escalate

If the correct priority application is unclear:
1. Apply the higher-priority rule as a safe default
2. Document the conflict
3. Escalate to the Architect for resolution

---

# Priority Assignment for All AES Rules

| Rule File | Priority | Tier |
|-----------|:---:|:---:|
| security-mandate.md | P0 | 1 (Always-On) |
| code-completion-mandate.md | P2 | 1 (Always-On) |
| logging-mandate.md | P2 | 1 (Always-On) |
| architecture-rules.md | P4 | 2 (Contextual) |
| testing-rules.md | P3 | 2 (Contextual) |
| git-rules.md | P5 | 2 (Contextual) |
| documentation-rules.md | P5 | 2 (Contextual) |

---


---

# Tier 3: Skills (On-Demand)

Tier 3 Skills are technology-specific or task-specific rule sets loaded by path or reference. Unlike Tier 1 (always-on) and Tier 2 (contextual), Skills are loaded explicitly when needed.

## Skill Format

Each Skill is a Markdown file in `.ai/skills/` with:

- **YAML frontmatter** — id, name, version, tier, tags, description
- **Body content** — Overview, When to Use, Prerequisites, Steps, Rules, Output

## Loading Mechanism

An AI agent loads a Skill when:

1. **Explicit reference:** User or workflow references a Skill by name or path
2. **Tag match:** The current task\'s technology or domain matches a Skill\'s tags
3. **Workflow step:** A workflow step specifies a Skill to load

## Priority

Tier 3 Skills have the same priority as Tier 2 Principles (P3-P7). They do not override Tier 1 Mandates (P0-P2).

## Available Skills

See `.ai/skills/` directory. Current Skills:

| ID | Name | Tags | Description |
|:--:|------|------|-------------|
| SKILL-001 | project-bootstrap | setup, project, new-project | Bootstrap a new AES project |
| SKILL-002 | nodejs-backend | nodejs, typescript, backend | Node.js/TypeScript backend rules |
| SKILL-003 | validation-runner | validation, testing, compliance | Run validation checks and generate reports |

# References

- AES Constitution Principle 5 (Role Separation): Rules apply uniformly across all roles.
- AES Constitution Principle 8 (No Silent Assumptions): Rule conflicts must be made explicit, not silently resolved.
- Inspired by [awesome-agv](https://github.com/irahardianto/awesome-agv) rule priority system.

