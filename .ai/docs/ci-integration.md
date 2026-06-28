# CI Integration for AES Quality Gates

Version: 0.6.0
Status: Active

---

# Purpose

Define how AES Quality Gates are automated through Continuous Integration (CI).

Pre-commit hooks catch issues before they are committed. CI catches issues before they are merged. Together, they create a defense-in-depth quality system that requires no manual compliance checking.

---

# CI Pipeline Overview

```
Push / Pull Request
    │
    ├── Job 1: Contract Compliance
    │   ├── Validate PRD documents (section presence)
    │   ├── Validate Architecture documents (section presence)
    │   └── Validate Task documents (section presence)
    │
    ├── Job 2: Pre-commit Checks
    │   ├── File naming convention (kebab-case)
    │   └── TODO tracking markers
    │
    ├── Job 3: Tests (project-specific)
    │   ├── Unit tests
    │   ├── Integration tests
    │   └── Regression tests
    │
    └── Job 4: Validation Report
        ├── Merge results from Jobs 1-3
        ├── Generate summary report
        └── Upload as build artifact
```

---

# Quick Start

## 1. Copy the Workflow Template

```bash
# From the AES framework repo to your project
cp .ai/ci/github-actions.yml your-project/.github/workflows/quality-gates.yml
```

## 2. Customize Test Commands

Edit `.github/workflows/quality-gates.yml` in your project:

```yaml
# In the "tests" job, uncomment and customize for your project:
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: 20

- name: Install dependencies
  run: npm ci

- name: Run tests
  run: npm test
```

## 3. Commit and Push

Push to GitHub. The workflow runs automatically on every push and pull request.

---

# Quality Gate Automation

## Gate 1: Contract Compliance

Validates that PRD, Architecture, and Task documents contain all required sections.

| Contract | Required Sections Checked |
|----------|--------------------------|
| PRD | Document Information, Overview, Business Goal, Functional Requirements, Acceptance Criteria |
| Architecture | Document Information, Overview, System Design, Module Breakdown, Technical Risks |
| Task | Document Information, Acceptance Criteria, Implementation Checklist, Definition of Done |

**Pass condition:** All required sections present in all documents.
**Fail action:** Block merge. Developer must add missing sections.

## Gate 2: Pre-commit Checks

Reuses the pre-commit hook logic in CI.

| Check | Rule Source | Blocks Merge? |
|-------|-------------|:-------------:|
| File naming (kebab-case) | documentation-rules.md | ✅ Yes |
| TODO tracking IDs | code-completion-mandate.md | ❌ Warning |

**Note:** console.log and hardcoded secret checks are better handled by the pre-commit hook locally. In CI, they are redundant (should have been caught before push).

## Gate 3: Test Execution

Runs project-specific tests. The template provides placeholder sections for:
- Node.js (npm test)
- Python (pytest)
- Go (go test)
- Other frameworks (custom script)

**Pass condition:** All tests pass.
**Fail action:** Block merge. Developer must fix failing tests.

---

# Customization

## Adding Custom Checks

To add project-specific CI checks, add new jobs to the workflow:

```yaml
custom-checks:
  name: Custom Checks
  runs-on: ubuntu-latest
  steps:
    - name: Run custom validation
      run: |
        # Your custom check here
        echo "Custom check passed"
```

## Changing Test Framework

Edit the "tests" job to match your project's test framework:

```yaml
# Python example
- name: Setup Python
  uses: actions/setup-python@v5
  with:
    python-version: "3.12"

- name: Install dependencies
  run: pip install -r requirements.txt

- name: Run tests
  run: pytest
```

## Disabling a Gate

To disable a gate, comment out the job or remove it from `needs`:

```yaml
tests:
  needs: [contract-compliance]  # Remove pre-commit-checks from needs
```

---

# Report Format

The validation report is a Markdown file uploaded as a build artifact:

```markdown
# AES Quality Gates Report

| Gate | Status |
|------|--------|
| Contract Compliance | ✅ Pass |
| Pre-commit Checks | ✅ Pass |
| Tests | ✅ Pass |

## Summary
- **Total Gates:** 3
- **Passed:** 3
- **Failed:** 0

✅ **All Quality Gates passed.**
```

Access the report from the Actions run page → Artifacts → `validation-report.md`.

---

# Integration with Other CI Systems

## GitLab CI

Adapt the workflow for GitLab CI (`.gitlab-ci.yml`):

```yaml
stages:
  - compliance
  - test
  - report

contract-compliance:
  stage: compliance
  script:
    - # Run section presence checks (same logic as GitHub Actions)

pre-commit-checks:
  stage: compliance
  script:
    - pwsh -File .githooks/pre-commit.ps1

tests:
  stage: test
  script:
    - # Project-specific test command

validation-report:
  stage: report
  script:
    - # Generate report
```

---

# Relationship to Pre-commit Hooks

| Layer | Timing | Catches | Bypass |
|-------|--------|---------|--------|
| **Pre-commit hook** | Before `git commit` | console.log, secrets, basic format | `--no-verify` |
| **CI pipeline** | Before `git merge` | Contract compliance, tests, conventions | Cannot bypass |

Together, they ensure quality is enforced at two independent points:
1. Developer's machine (fast, immediate feedback)
2. CI server (comprehensive, cannot bypass)

---

# Prerequisites

- **GitHub repository** (for GitHub Actions) or equivalent CI system
- **PowerShell** installed on the CI runner (for pre-commit check reuse)
- **Project-specific test tools** (Node.js, Python, etc.)

---

# Related Documents

- .githooks/pre-commit.ps1 (pre-commit hook implementation)
- .ai/docs/pre-commit-hooks.md (pre-commit hook documentation)
- .ai/schemas/ (JSON Schema definitions for contract validation)
- .ai/workflows/feature.md (workflow with Quality Gates)
- .ai/contracts/ (contract definitions)
