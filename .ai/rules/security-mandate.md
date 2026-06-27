# Security Mandate

Version: 0.4.0
Tier: 1 — Always-On Mandate
Priority: P0 — Security always wins

---

# Purpose

Define non-negotiable security constraints that apply to every AI agent, every session, every task.

This mandate is based on the principle that **security cannot be retrofitted**. It must be present from the first line of code.

Inspired by:
- [Rugged Software Manifesto](https://ruggedsoftware.org/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [awesome-agv Security Mandate](https://github.com/irahardianto/awesome-agv)

---

# Core Principle

**Deny by default. Trust no input. Fail closed.**

When security and convenience conflict, security wins. No exceptions. No shortcuts. No "just for now."

---

# Mandates

## S1: Input Validation

**Every input from outside the system boundary MUST be validated before use.**

This includes:
- HTTP request parameters, headers, and bodies
- File uploads and file contents
- Environment variables
- Database query results (they may have been corrupted)
- Messages from queue systems
- Data from external APIs

Validation rules:
- Whitelist, not blacklist. Define what is valid, reject everything else.
- Validate at the boundary (the earliest point of entry).
- Validate type, format, range, and length.
- Reject invalid input. Do not sanitize and proceed.

**AI agent rule:** Never assume input is safe. Never skip validation for "internal" APIs — internal APIs become external when the network is compromised.

---

## S2: Authentication & Authorization

**Every protected operation MUST verify both identity (auth) and permission (authz).**

- Authentication: Verify who is making the request.
- Authorization: Verify they are allowed to perform this specific action on this specific resource.
- Do not rely on client-side checks. All authz must be server-side.
- Do not expose internal IDs in URLs without authorization checks.

**AI agent rule:** Never implement a protected endpoint without auth. Never assume "this will be added later." Auth is not a feature — it is infrastructure.

---

## S3: Secret Management

**Secrets MUST NEVER appear in source code, configuration files, logs, or error messages.**

Secrets include:
- Passwords and API keys
- Private keys and certificates
- Database connection strings
- Session signing keys
- Third-party service tokens

Rules:
- Secrets live in environment variables or a secrets manager (never in `.env.example` with real values).
- `.env` and any file containing secrets MUST be in `.gitignore`.
- Logging MUST redact secrets automatically (see logging-mandate.md).
- Error messages MUST NOT leak connection strings, internal paths, or stack traces to end users.

**AI agent rule:** Never generate example code with hardcoded secrets. Never log a full request object without redacting Authorization headers. Never commit a `.env` file.

---

## S4: Dependency Security

**Every third-party dependency introduces risk. Dependencies MUST be reviewed and kept current.**

- Pin dependency versions (no floating `latest` tags).
- Check for known vulnerabilities before adding a dependency.
- Minimize the dependency tree. Each dependency is a supply-chain risk.
- Regularly audit and update dependencies.

**AI agent rule:** Never add a dependency without checking if the standard library or an existing dependency already provides the capability. Prefer zero-dependency solutions for simple needs (e.g., prefer `crypto` over `bcryptjs` if the standard library provides equivalent security).

---

## S5: Data Protection

**Sensitive data MUST be protected at rest and in transit.**

- Passwords: Hashed (not encrypted, not plaintext). Use the strongest available algorithm.
- Personal data: Minimize collection. Delete when no longer needed.
- Data in transit: Encrypted (TLS 1.2+ minimum, TLS 1.3 preferred).
- Data at rest: Encrypted if containing credentials, PII, or financial data.

**AI agent rule:** Never store passwords in plaintext — not in logs, not in databases, not in session stores. Never implement your own cryptography. Use well-audited libraries.

---

## S6: Secure by Default

**The default configuration MUST be the secure configuration.**

- Default to deny. Opt-in to allow.
- Default to the most restrictive permission set.
- Default to fail closed (deny access on error, not allow).
- Feature flags default to OFF for security-sensitive features.

**AI agent rule:** When generating configuration files or environment examples, set the secure defaults. Add comments explaining why a setting matters for security.

---

## S7: Injection Prevention

**Never concatenate user input into commands, queries, or code.**

- SQL: Use parameterized queries. Never string-interpolate input into SQL.
- Shell: Avoid shell commands. If unavoidable, use argument arrays, not string concatenation.
- HTML: Escape output. Use template engines with auto-escaping.
- LDAP, XML, XPath: Use the appropriate parameterized API for each.

**AI agent rule:** If you find yourself writing string concatenation with user input, stop. You are about to create a vulnerability. Use the safe API instead.

---

# What AI Agents MUST NOT Do

| Forbidden Action | Because |
|---|---|
| Disable security checks "temporarily" | Temporary becomes permanent |
| Hardcode secrets | Secrets in code = secrets in git history forever |
| Use `eval()`, `exec()`, or equivalent with user input | Remote code execution vulnerability |
| Skip input validation for performance | Performance gained now = breach later |
| Generate self-signed certificates for production | Trust anchor must be valid |
| Implement custom cryptography | Even experts get this wrong |
| Log sensitive data without redaction | Logs are the most overlooked attack surface |

---

# Compliance Check

Before completing any implementation task, the AI agent MUST verify:

- [ ] All inputs are validated at the boundary
- [ ] All protected operations check auth AND authz
- [ ] No secrets in code, config, logs, or error messages
- [ ] Dependencies are pinned and reviewed
- [ ] Sensitive data is protected (hashed/encrypted as appropriate)
- [ ] Defaults are secure
- [ ] No user input is concatenated into commands/queries

If any item is unchecked, the implementation is NOT complete.

---

# References

- OWASP Top 10: https://owasp.org/www-project-top-ten/
- Rugged Software Manifesto: https://ruggedsoftware.org/
- Inspired by [awesome-agv security-mandate.md](https://github.com/irahardianto/awesome-agv)
