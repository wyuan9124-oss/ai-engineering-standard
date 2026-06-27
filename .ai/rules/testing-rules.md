# Testing Rules

Version: 0.4.0
Tier: 2 — Contextual Principle
Priority: P3 — Testability
Activation: When writing or modifying code that has or needs tests

---

# Purpose

Define testing standards that ensure code is verifiable before it is considered complete.

Code that cannot be tested cannot be trusted. Testing is not optional.

---

# Principles

## T1: Test Pyramid

Follow the test pyramid proportions:

| Test Type | Proportion | Scope | Speed |
|-----------|:---:|-------|:-----:|
| Unit tests | ~70% | Single function/module | Fast (ms) |
| Integration tests | ~20% | Multiple modules together | Medium (100ms-1s) |
| End-to-end tests | ~10% | Full system, real dependencies | Slow (1s+) |

**AI agent rule:** Every new function MUST have unit tests. Integration tests are required for module boundaries. E2E tests are required for critical user journeys.

---

## T2: Test Naming

Test names MUST describe the scenario, not the implementation.

```
✅ it('returns false when the password is shorter than 8 characters')
✅ it('returns the user when email and password match')

❌ it('test validatePassword')
❌ it('should work')
❌ it('handles case 3')
```

Format: `[action] → [condition] → [expected result]`

---

## T3: Test Structure

Each test MUST follow Arrange-Act-Assert:

```typescript
// Arrange — set up the test data and preconditions
const user = { email: 'test@example.com', password: 'short' };

// Act — call the function under test
const result = validatePassword(user.password);

// Assert — verify the outcome
expect(result).toBe(false);
```

Tests with multiple act/assert cycles are a code smell — they test too many things at once.

---

## T4: Test Data

Test data MUST be:

- **Explicit:** Values are defined in the test, not loaded from a fixture file (when practical).
- **Realistic:** Use data that resembles production. `"test@example.com"` is better than `"foo@bar"`.
- **Minimal:** Include only the fields relevant to the test. Excess data obscures intent.
- **Isolated:** Each test creates its own data. Tests must not depend on data from other tests.

---

## T5: Test Doubles

Use test doubles strategically:

| Double | When to Use | Example |
|--------|-------------|---------|
| **Stub** | You need a predictable return value | `stub(UserRepo).findById.toReturn(mockUser)` |
| **Mock** | You need to verify a call happened | `expect(emailService.send).toHaveBeenCalledWith(...)` |
| **Fake** | You need a working in-memory implementation | In-memory database for integration tests |
| **Spy** | You need to observe real behavior without changing it | Wrapping a real logger to capture calls |

**AI agent rule:** Do not mock what you do not own. Wrap third-party APIs in your own interface, then mock your interface.

---

## T6: Test Coverage

Coverage targets:

| Metric | Target | Notes |
|--------|:---:|-------|
| Line coverage | ≥ 80% | Every line should be exercised at least once |
| Branch coverage | ≥ 70% | Every if/else, switch case, and ternary |
| Function coverage | ≥ 90% | Every function should be called by at least one test |

Coverage is necessary but not sufficient. 100% coverage with no assertions is meaningless. Focus on behavioral coverage: are all expected behaviors tested?

---

## T7: Regression Tests

Every bug fix MUST include a regression test.

1. Write a test that reproduces the bug (test fails).
2. Implement the fix (test passes).
3. The test stays in the suite forever.

This ensures the same bug never recurs silently.

---

## T8: Test Independence

Tests MUST be independent. The order of test execution must not matter.

- Each test sets up its own state.
- Each test cleans up after itself.
- No test depends on a side effect from another test.
- Use `beforeEach` for common setup, not for shared mutable state.

---

# Testing Checklist

Before completing any implementation task, the AI agent MUST verify:

- [ ] Unit tests cover all new functions
- [ ] Tests follow Arrange-Act-Assert
- [ ] Test names describe the scenario
- [ ] Test data is explicit and isolated
- [ ] No mocking of third-party code without a wrapper interface
- [ ] Regression test is included for bug fixes
- [ ] All tests pass
- [ ] Coverage meets targets (or has documented exceptions)

---

# References

- AES Constitution Principle 9 (Continuous Validation)
- Inspired by [awesome-agv testing-strategy.md](https://github.com/irahardianto/awesome-agv)
