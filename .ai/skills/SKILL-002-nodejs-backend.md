---
id: SKILL-002
name: "nodejs-backend"
version: "0.7.0"
tier: 3
type: skill
activation: on-demand
tags: [nodejs, typescript, backend, api, express]
description: "Technology-specific rules for Node.js/TypeScript backend projects"
---

# Node.js Backend Skill

## Overview

This Skill defines technology-specific rules for Node.js/TypeScript backend projects built with AES. Apply these rules when the Architecture Document specifies Node.js as the runtime.

## When to Use

- Architecture Document specifies Node.js runtime
- Backend tasks involve TypeScript, Express, or similar Node.js frameworks
- Setting up a new Node.js project within AES

## Technology Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| Runtime | Node.js 20+ LTS | Long-term support, modern JS features |
| Language | TypeScript 5+ | Type safety, AES documentation-rules compliance |
| Test Framework | Vitest | Fast, compatible with TypeScript, AES testing-rules |
| Package Manager | npm | Standard, no additional tooling required |

## Project Structure

```
backend/
    src/
        index.ts          — Entry point
        routes/           — API route handlers
        services/         — Business logic
        middleware/       — Express middleware
        utils/            — Shared utilities
        types/            — TypeScript type definitions
    tests/
        unit/             — Unit tests
        integration/      — Integration tests
    package.json
    tsconfig.json
    vitest.config.ts
```

## Rules

### Rule N1: Module Structure

Each module in `src/services/` must have:
- A single exported class or function
- Clear input/output types
- No side effects at module level
- Maximum 200 lines per file

### Rule N2: Async Error Handling

Every async function must handle errors:

```typescript
// ✅ Correct
export async function sendEmail(email: string): Promise<void> {
  try {
    // implementation
    logger.info("Email sent", { operation: "email.send" });
  } catch (error) {
    logger.error("Email failed", error as Error, { operation: "email.send" });
    throw error;
  }
}
```

### Rule N3: API Route Pattern

Routes follow a consistent pattern:

```typescript
router.post("/reset-password", async (req, res, next) => {
  try {
    const { token, password } = req.body;
    // ... implementation
    res.json({ success: true });
  } catch (error) {
    next(error); // Forward to error handler middleware
  }
});
```

### Rule N4: Configuration

Use environment variables with validation:

```typescript
const config = {
  port: parseInt(process.env.PORT || "3000", 10),
  databaseUrl: process.env.DATABASE_URL || "",
};
```

### Rule N5: TypeScript Configuration

- `strict: true` in tsconfig.json
- `ES2022` target
- `node` module resolution

## Output

A Node.js backend project following AES standards with:
- TypeScript configuration
- Vitest test setup
- Module structure matching the Architecture Document
- Error handling patterns
- Logging integration with the AES structured logger
