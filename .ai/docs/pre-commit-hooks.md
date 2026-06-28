# Pre-commit Hooks for AES Projects

Version: 0.6.0
Status: Active

---

# Purpose

Define how AES Rules are enforced through git pre-commit hooks.

Pre-commit hooks run automatically before each `git commit`. They catch common violations before they enter the repository, reducing review overhead and preventing low-quality commits.

---

# Installation

## Quick Start

AES provides a sample pre-commit hook at `.githooks/pre-commit`. To enable it:

```bash
# From the project root
git config core.hooksPath .githooks
```

After this, `git commit` will automatically run the hook.

## Manual Setup

If you prefer a manual approach:

1. Copy `.githooks/pre-commit` to `.git/hooks/pre-commit`
2. Make it executable: `chmod +x .git/hooks/pre-commit` (Linux/Mac) or ensure PowerShell execution policy allows it (Windows)

---

# Included Checks

The default pre-commit hook runs these checks on staged files:

| # | Check | Rule Source | Blocks Commit? | Notes |
|:-:|-------|-------------|:--------------:|-------|
| 1 | **File naming convention** | documentation-rules.md | ❌ Warning | Ensures kebab-case for Markdown files |
| 2 | **File size limit** (1MB) | General best practice | ✅ Yes | Prevents accidental large file commits |
| 3 | **No console.log()** in source files | logging-mandate.md L1 | ✅ Yes | Excludes test files (.test.ts, tests/ directory) |
| 4 | **No hardcoded secrets** | security-mandate.md S3 | ✅ Yes | Checks for password, API key, token, secret patterns |
| 5 | **TODO markers** without tracking ID | code-completion-mandate.md | ❌ Warning | Requires format: `TODO TASK-123: description` |

---

# Check Details

## Check 1: File Naming Convention

All files must follow `kebab-case` naming: lowercase letters, hyphens, no underscores or spaces.

✅ `user-auth-service.ts`, `prd.md`, `architecture-overview.md`
❌ `UserAuthService.ts`, `prd_draft.md`, `architecture overview.md`

## Check 2: File Size Limit

Files larger than 1MB should not be committed. This prevents accidentally committing:
- Dependency directories (`node_modules/`)
- Build artifacts
- Large binary files
- Database dumps

If you need to commit a large file intentionally, use `git commit --no-verify`.

## Check 3: No console.log()

The logging-mandate.md L1 requires structured logging, not `console.log()`. The hook checks staged source files (.ts, .js, .tsx, .jsx, .py, .go) for `console.log`, `console.debug`, `console.error`, `console.warn` calls.

Test files are excluded (files matching `*.test.*` or in `tests/` directory), since console output in tests is sometimes intentional.

## Check 4: No Hardcoded Secrets

The security-mandate.md S3 requires no secrets in code. The hook checks for common patterns:

```
password = "plaintext"        ❌
API_KEY = "sk-1234..."        ❌
secret: "my-secret-value"     ❌
token = process.env.TOKEN     ✅ (uses environment variable)
```

## Check 5: TODO Markers

The code-completion-mandate.md requires TODO markers to have a tracking ID. The hook checks for TODO without a following TASK-NNN, ISSUE-NNN, or #NNN reference.

```
// TODO: fix this later                  ❌
// TODO TASK-042: fix rate limiting     ✅
// TODO (#123): add validation          ✅
```

---

# Customization

## Adding Custom Checks

To add project-specific checks, edit `.githooks/pre-commit`. The script is organized by numbered check sections:

```powershell
# --- Check 6: Custom check ---
Write-Host "  Check 6: Your custom check..." -ForegroundColor Yellow
# Add your logic here
```

## Bypassing Hooks

In emergency situations, hooks can be bypassed:

```bash
git commit --no-verify
```

Use this sparingly. Every bypassed check is a potential issue that must be caught later in Code Review.

## Disabling Specific Checks

To disable a check without removing it, set a flag at the top of the hook:

```powershell
$DISABLE_CHECK_3 = $true   # Skip console.log check
```

---

# Integration with CI

Pre-commit hooks are a development-time safeguard. For production-grade enforcement, the same checks should run in CI:

1. Pre-commit hook catches issues before commit
2. CI pipeline re-runs the same checks on every push
3. CI can use the same validation scripts in `.ai/scripts/`

This ensures that even if a developer bypasses hooks locally, CI will catch violations.

---

# Compatibility

| Platform | Support | Notes |
|----------|:-------:|-------|
| Windows (PowerShell 7+) | ✅ Full | Default hook uses pwsh |
| Windows (PowerShell 5) | ✅ Full | Compatible |
| Linux/macOS | ⚠️ Requires pwsh | Install PowerShell Core, or adapt to bash |

The default hook is written in PowerShell for maximum Windows compatibility. For Linux/macOS, adapt the checks to bash or install PowerShell Core.

---

# Related Documents

- rules/logging-mandate.md (console.log prohibition)
- rules/security-mandate.md (secret management)
- rules/code-completion-mandate.md (TODO tracking)
- rules/documentation-rules.md (file naming)
- .githooks/pre-commit (default hook implementation)
