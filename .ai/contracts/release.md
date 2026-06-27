# Release Contract

Version: 0.3.0

---

# Purpose

Define the minimum required structure and quality bar for a Release Document.

Every release in AES must comply with this contract.

The Release Contract ensures that every release is traceable, reversible, and communicated clearly to all stakeholders.

---

# Required Sections

## 1. Release Metadata

**Purpose:** Uniquely identify the release.

Must include:

- Release version (semantic versioning: MAJOR.MINOR.PATCH)
- Release date
- Release type (Major / Minor / Patch / Hotfix)
- Author role
- Status (Draft / Approved / Released / Superseded)

---

## 2. Release Summary

**Purpose:** One-paragraph summary for stakeholders who only read this section.

Must answer:

- What changed?
- Who is affected?
- Why was this released now?

---

## 3. Changes

**Purpose:** Enumerate every change included in this release.

Group changes by type:

- **Added:** New features or capabilities
- **Changed:** Modifications to existing behavior
- **Deprecated:** Features that will be removed in a future release
- **Removed:** Features that have been removed
- **Fixed:** Bug fixes
- **Security:** Security-related changes

Each change must reference its source (PRD, Task ID, Issue ID).

---

## 4. Migration Notes

**Purpose:** Guide users and operators through the upgrade.

Must include:

- Steps required to upgrade from the previous version
- Breaking changes and how to adapt
- Configuration changes required
- Data migration steps (if applicable)

If no migration is required, explicitly state: "No migration required. Drop-in replacement for v[previous]."

---

## 5. Validation Evidence

**Purpose:** Prove the release has been tested.

Must include:

- Summary of tests executed
- Test results (pass / fail / skipped)
- Known issues carried into this release
- Reference to the full Test Report

---

## 6. Rollback Plan

**Purpose:** Define how to undo this release if something goes wrong.

Must include:

- Rollback steps (ordered, tested)
- Expected rollback duration
- Data implications of rollback
- Who is authorized to trigger a rollback

If rollback is not possible, explicitly state why and what the alternative recovery path is.

---

## 7. Approval

**Purpose:** Record who signed off on the release.

Must include:

- Role
- Name
- Date of approval
- Scope of approval (e.g. "Approved code changes only; deployment pending")

---

## 8. Release Checklist

**Purpose:** Ensure all release activities are complete.

- [ ] All changes are documented
- [ ] Migration notes are written and tested
- [ ] Validation evidence is attached
- [ ] Rollback plan is documented
- [ ] Approvals are recorded
- [ ] VERSION file updated
- [ ] CHANGELOG updated
- [ ] Git tag created
- [ ] Stakeholders notified

---

# Output Format

Markdown.

---

# Versioning Policy

AES follows Semantic Versioning (SemVer):

- **MAJOR:** Breaking changes to contracts, workflows, or the Constitution
- **MINOR:** New capabilities (new roles, new workflows, contract expansions)
- **PATCH:** Clarifications, bug fixes, template improvements

Version numbers in AES documents track the standard itself, not the project being built with AES.
