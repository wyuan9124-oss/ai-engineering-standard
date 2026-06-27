# Logging & Observability Mandate

Version: 0.4.0
Tier: 1 — Always-On Mandate
Priority: P2 — Completion & Observability

---

# Purpose

Define non-negotiable logging and observability standards.

Code that runs without observability is code that fails silently. Every operation must be traceable from entry to exit.

---

# Core Principle

**Every operation entry point MUST log start, success, and failure.**

If an operation is worth running, it is worth knowing whether it succeeded.

---

# Mandates

## L1: Structured Logging

All logs MUST be structured (JSON format preferred).

Each log entry MUST include at minimum:

| Field | Description | Required |
|-------|-------------|:---:|
| `timestamp` | ISO 8601 with timezone | ✅ |
| `level` | ERROR, WARN, INFO, DEBUG | ✅ |
| `message` | Human-readable description of the event | ✅ |
| `correlationId` | Unique ID linking all logs for one request/operation | ✅ |
| `operation` | Name of the operation (e.g. "auth.login", "user.create") | ✅ |
| `duration` | Operation duration in milliseconds | On success/failure |
| `error` | Error details (type, message, stack) | On failure |

**AI agent rule:** Never use `console.log()` or `print()` for production logging. Use the project's structured logging library. Generate correlation IDs at the earliest entry point and propagate them through all downstream calls.

---

## L2: Log Levels

Use log levels consistently:

| Level | When to Use | Example |
|-------|-------------|---------|
| **ERROR** | Operation failed. Human attention needed. | "Failed to process payment: gateway timeout" |
| **WARN** | Something unexpected but handled. May need attention later. | "Retry attempt 3/5 for email delivery" |
| **INFO** | Normal operation milestones. | "User login successful", "Order created: #12345" |
| **DEBUG** | Detailed diagnostic information. Off in production by default. | "Query parameters: {email: 'u***@e***.com'}" |

**AI agent rule:** Do not log at ERROR level for expected failure modes (e.g. "user not found" during login). That is INFO. ERROR means "the system has a problem," not "the user made a mistake."

---

## L3: What MUST Be Logged

| Event | Level | Notes |
|-------|:---:|-------|
| Operation start | DEBUG | Include operation name + correlationId |
| Operation success | INFO | Include duration + key result fields |
| Operation failure | ERROR | Include error type, message, and correlationId |
| Authentication events | INFO | Login success, login failure, password change, session expiry |
| Authorization failures | WARN | Attempted access to protected resource without permission |
| Data mutations | INFO | Create, update, delete — include entity type and ID (not the data itself) |
| External service calls | DEBUG | Include service name, operation, duration |
| Configuration changes | WARN | Any runtime config change |
| Application startup/shutdown | INFO | Include version, environment, and node/process ID |

---

## L4: What MUST NOT Be Logged

| Never Log | Because |
|-----------|---------|
| Passwords, tokens, API keys | Security breach via log access |
| Full credit card numbers | PCI DSS violation |
| Personal data (PII) without redaction | GDPR/Privacy violation |
| Full request/response bodies in production | May contain sensitive data; use DEBUG level with redaction |
| Stack traces to end users | Information disclosure |

**AI agent rule:** When in doubt, redact. A log entry that might contain sensitive data should be scrubbed before writing. Implement redaction at the logging layer, not at each call site.

---

## L5: Error Handling and Logging

Every error MUST be logged before it is handled or propagated.

```
❌ try { ... } catch (e) { return null; }    // Swallowed error, no trace
✅ try { ... } catch (e) { logger.error("operation failed", { error: e }); throw e; }
```

When catching and handling an error (not re-throwing):
- Log at ERROR level with full context
- Include the operation that failed
- Include the inputs that led to the failure (with sensitive fields redacted)

---

## L6: Observability Endpoints

Every service MUST expose:

| Endpoint | Purpose |
|----------|---------|
| `GET /health` | Liveness check. Returns 200 if the process is running. |
| `GET /health/ready` | Readiness check. Returns 200 if the service can accept requests (DB connected, caches warm, etc.). |

Health checks MUST NOT leak internal state to unauthenticated callers. Return `{ "status": "ok" }` or `{ "status": "degraded" }` — not database connection strings or memory dumps.

---

# Compliance Check

Before completing any implementation task, the AI agent MUST verify:

- [ ] All operation entry points log start, success, and failure with correlationId
- [ ] Logs use structured format (JSON)
- [ ] Log levels are used correctly (ERROR = system problem, not user error)
- [ ] No sensitive data is logged
- [ ] Errors are logged before being handled or propagated
- [ ] Health check endpoints are implemented
- [ ] Correlation IDs are propagated across service boundaries

---

# References

- 12-Factor App, Chapter XI: Logs — https://12factor.net/logs
- Inspired by [awesome-agv logging-and-observability-mandate.md](https://github.com/irahardianto/awesome-agv)
