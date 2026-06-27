# Architecture Rules

Version: 0.4.0
Tier: 2 — Contextual Principle
Priority: P4 — Maintainability
Activation: When designing or modifying system structure

---

# Purpose

Define architecture standards that guide AI agents when making structural decisions.

These rules activate contextually — when the agent is designing modules, creating new files, establishing dependencies, or refactoring.

---

# Principles

## A1: Feature-Based Organization

Code MUST be organized by feature, not by technical layer.

```
✅ src/features/auth/login.ts       (all login logic in one place)
✅ src/features/auth/register.ts
✅ src/features/auth/auth-service.ts

❌ src/controllers/login.ts          (scattered by layer)
❌ src/services/auth-service.ts
❌ src/models/user.ts
```

Why: When a feature changes, all related code should be in one directory. This minimizes the blast radius of changes and makes it obvious what a feature touches.

---

## A2: I/O Isolation

Business logic MUST be separated from I/O concerns.

```
✅ Pure function: validatePassword(password, hash) → boolean
   (No database access, no HTTP, no filesystem — fully testable)

❌ Mixed: validatePassword(userId, password) → boolean
   (Reads user from DB, validates, updates last-login — hard to test)
```

The pattern:
1. Read data from I/O boundary
2. Pass pure data to business logic
3. Write results back through I/O boundary

Business logic should never import database drivers, HTTP clients, or filesystem modules.

---

## A3: Dependency Direction

Dependencies MUST point inward. High-level policy must not depend on low-level details.

```
Domain (business rules)
  ↑
Application (use cases)
  ↑
Infrastructure (database, HTTP, filesystem)
```

The domain layer has zero external dependencies. Infrastructure depends on domain, never the reverse.

---

## A4: Public API Boundaries

Every module MUST define a clear public API. Internal implementation details MUST NOT be imported by other modules.

- Use `index.ts` (or language equivalent) to export the public API.
- Mark internal functions as private/protected.
- If another module needs an internal function, either make it part of the public API or reconsider the module boundary.

**AI agent rule:** Never import from a module's internal path (e.g. `../../auth/internal/hash-utils`). If it's not exported from the module's public API, it's not yours to use.

---

## A5: No Circular Dependencies

The dependency graph MUST be a DAG (directed acyclic graph). Circular dependencies are a design error.

If module A imports from module B, module B must not import from module A (directly or transitively).

**AI agent rule:** Before adding an import, check whether it creates a cycle. If `tsc --noEmit` or the equivalent fails with a circular dependency error, fix the design, not the tool configuration.

---

## A6: Composition Over Inheritance

Prefer composition over inheritance. Inheritance creates tight coupling and fragile hierarchies.

```
✅ class UserService {
     constructor(private hasher: PasswordHasher) {}
   }

❌ class UserService extends BaseService {
     // Now permanently coupled to BaseService's design
   }
```

Use inheritance only when there is a clear "is-a" relationship and the base class is stable.

---

## A7: Rule of Three

Duplication is tolerated once. Abstract on the third occurrence.

- First time: Write the code.
- Second time: Copy and note the duplication.
- Third time: Abstract into a shared utility.

Abstracting too early creates the wrong abstraction. Abstracting too late creates maintenance debt. Three occurrences is the sweet spot.

---

## A8: Configuration Over Code

Values that change between environments MUST be configurable, not hardcoded.

| Hardcoded (❌) | Configurable (✅) |
|---|---|
| `const PORT = 3000` | `const PORT = process.env.PORT \|\| 3000` |
| `const DB_URL = "postgresql://..."` | `const DB_URL = config.database.url` |
| `const TIMEOUT = 5000` | `const TIMEOUT = config.timeoutMs \|\| 5000` |

Configuration must have sensible defaults and be documented (in `.env.example` or equivalent).

---

# Module Design Checklist

Before creating a new module, the AI agent MUST verify:

- [ ] The module has a single, clear responsibility
- [ ] It can be named with a noun, not "utils" or "helpers" or "common"
- [ ] Its public API is minimal and well-defined
- [ ] Its dependencies point inward (toward domain, away from infrastructure)
- [ ] It does not create a circular dependency
- [ ] It belongs in an existing feature directory (not a new top-level directory)

---

# References

- AES Constitution Principle 4 (Single Responsibility)
- Hexagonal Architecture (Alistair Cockburn)
- Inspired by [awesome-agv architectural-pattern.md](https://github.com/irahardianto/awesome-agv)
- Inspired by [agent-rules-books](https://github.com/ciembor/agent-rules-books) — Clean Architecture
