# Git Rules

Version: 0.4.0
Tier: 2 — Contextual Principle
Priority: P5 — Consistency
Activation: When committing, branching, or preparing pull requests

---

# Purpose

Define Git standards that ensure a clean, traceable, and reversible commit history.

Git history is the permanent record of the project. It must be usable by anyone — including future AI agents — to understand what changed and why.

---

# Principles

## G1: Conventional Commits

Commit messages MUST follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

Types:

| Type | When to Use |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, missing semicolons (no code change) |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `test` | Adding or fixing tests |
| `chore` | Build process, tooling, dependencies |
| `perf` | Performance improvement |
| `ci` | CI/CD configuration |
| `revert` | Reverting a previous commit |

Examples:
```
feat(auth): add password reset flow
fix(login): handle expired session tokens gracefully
docs(rules): add git-rules.md to AES
refactor(user): extract password hashing to separate module
test(auth): add integration tests for login endpoint
chore(deps): update typescript to 5.5
```

---

## G2: Atomic Commits

Each commit MUST be a single logical change.

- One feature = one commit (or one commit per meaningful step).
- Do not mix unrelated changes in one commit.
- Do not commit half-finished work to main/master.

**AI agent rule:** If the commit message needs "and" to describe what changed, it should probably be two commits.

---

## G3: Branch Naming

Branch names MUST follow this pattern:

```
<type>/<description>
```

Examples:
```
feat/password-reset
fix/session-expiry-crash
refactor/extract-password-hasher
docs/git-rules
chore/update-deps
```

No generic branch names like `fix-bug`, `my-changes`, or `test`.

---

## G4: Commit Content

What to commit:
- Source code
- Tests
- Configuration files (without secrets)
- Documentation
- AES standard files

What NOT to commit:
- Secrets (`.env` with real values, API keys, certificates)
- Generated code (`dist/`, `build/`, `node_modules/`)
- OS files (`.DS_Store`, `Thumbs.db`)
- IDE personal settings (`.vscode/settings.json` unless project-standard)
- Large binary files (use Git LFS or external storage)

---

## G5: Pull Request Standards

A pull request MUST include:

1. **Description:** What changed and why
2. **Testing:** How the change was tested
3. **Screenshots/Logs:** If UI change or significant behavior change
4. **Breaking Changes:** Called out explicitly
5. **References:** Link to the PRD, Architecture, or Task documents

PR template:
```markdown
## What

[Brief description of the change]

## Why

[The problem this solves. Reference the PRD/Task.]

## How Tested

- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing performed

## Breaking Changes

- None / [List breaking changes and migration steps]

## References

- Task: [TASK-XXX]
- Architecture: [link]
```

---

## G6: History Preservation

Never rewrite public history.

- Never force-push to main/master.
- Never squash merge without preserving the individual commit context.
- Rebase feature branches before merging for a clean linear history, but do not rebase after the branch has been shared.

---

# Compliance Check

Before pushing, the AI agent MUST verify:

- [ ] Commit message follows Conventional Commits
- [ ] Commit is atomic (one logical change)
- [ ] Branch name follows `<type>/<description>`
- [ ] No secrets, generated code, or OS files are committed
- [ ] PR description is complete (if applicable)
- [ ] No force-push to shared branches

---

# References

- Conventional Commits: https://www.conventionalcommits.org/
- AES Constitution Principle 7 (Explicit Decisions): Every commit must explain why.
