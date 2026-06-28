---
id: SKILL-003
name: "validation-runner"
version: "0.7.0"
tier: 3
type: skill
activation: on-demand
tags: [validation, testing, compliance, report]
description: "Steps for running validation and generating compliance reports in an AES project"
---

# Validation Runner Skill

## Overview

This Skill defines how to run validation checks and generate compliance reports for an AES project. Use this Skill at the end of a sprint or before releasing.

## When to Use

- Before releasing a feature or bug fix
- After completing a sprint
- When generating a validation report for a release
- When checking contract compliance

## Prerequisites

- Project directory with AES artifacts (PRD, Architecture, Tasks)
- `.ai/schemas/` directory available (v0.6.0+)
- `scripts/validate-contract.ps1` available (v0.6.0+)
- Pre-commit hooks enabled

## Steps

### Step 1: Run Pre-commit Checks

```powershell
pwsh -NoProfile -ExecutionPolicy Bypass -File .githooks/pre-commit.ps1
```

Checks:
- ✅ File naming convention (kebab-case)
- ✅ File size limit (1MB)
- ✅ No console.log() in source files
- ✅ No hardcoded secrets
- ✅ TODO tracking IDs

### Step 2: Validate Contract Compliance

Run the contract validation script on all project artifacts:

```powershell
# Validate PRD
pwsh scripts/validate-contract.ps1 -SchemaPath .ai/schemas/prd.json -DocumentPath sandbox/<project>/prd.md

# Validate Architecture
pwsh scripts/validate-contract.ps1 -SchemaPath .ai/schemas/architecture.json -DocumentPath sandbox/<project>/architecture.md

# Validate Tasks
pwsh scripts/validate-contract.ps1 -SchemaPath .ai/schemas/task.json -DocumentPath sandbox/<project>/task.md
```

### Step 3: Run Tests

```powershell
cd sandbox/<project>/backend
npx vitest run
```

### Step 4: Generate Validation Report

Create a validation report at `sandbox/<project>/validation-report.md`:

```markdown
# Validation Report

| Check | Result |
|-------|:------:|
| Pre-commit Checks | ✅ Pass |
| Contract Compliance | ✅ Pass |
| Tests | N/N Pass |
| Cross-Harness Review | ✅ Complete |

## Summary
- **Verdict:** Go / No-Go
- **Findings:** N issues found
```

## Rules

- Run all validation steps before any release
- If any check fails, the project is not ready for release
- Document all deferred issues with reasons
- Include the validation report in the release artifacts

## Validation Matrix

| Gate | Tool/Script | Blocks Release? |
|------|-------------|:--------------:|
| Pre-commit checks | `.githooks/pre-commit.ps1` | ✅ Yes |
| Contract compliance | `scripts/validate-contract.ps1` | ✅ Yes |
| Tests | `npx vitest run` | ✅ Yes |
| Cross-Harness Review | Manual | Recommended |
| Security Review | Manual | ✅ Yes |

## Output

A complete validation report (`validation-report.md`) documenting:
- Pre-commit check results
- Contract compliance status
- Test results
- Cross-harness review findings (if applicable)
- Overall verdict (Go / No-Go)
- Recommendations
