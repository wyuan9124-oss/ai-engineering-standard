# Playbook: Release

Version: 0.3.0

---

## Goal

Execute a release following AES Release Engineering Standards.

---

## Prerequisites

- Completed feature, fix, or change
- Validation evidence
- Approval from relevant roles

---

## Steps

### 1. Determine Release Type

| Type | When | Version Bump |
|------|------|-------------|
| Patch | Bug fixes, clarifications, template improvements | 0.3.0 → 0.3.1 |
| Minor | New capabilities, new roles, new workflows, contract expansions | 0.3.0 → 0.4.0 |
| Major | Breaking changes to contracts, workflows, or Constitution | 0.3.0 → 1.0.0 |

### 2. Prepare Release Document

Follow `contracts/release.md`:

- Release metadata
- Release summary
- Changes (grouped by type)
- Migration notes
- Validation evidence
- Rollback plan
- Approvals

### 3. Update Version Files

- Update `VERSION` file with the new version number.
- Update `CHANGELOG.md` with the release entry.

### 4. Create Git Tag

```bash
git add .
git commit -m "release: vX.Y.Z - [short summary]"
git tag -a vX.Y.Z -m "Release vX.Y.Z"
```

Tag message should include:
- Release type
- Key changes
- Migration notes (if applicable)

### 5. Verify Release

- Check that VERSION file contains the correct version.
- Check that CHANGELOG.md is updated.
- Check that all changed documents have correct version numbers.
- Run any project-specific validation.

### 6. Communicate

Notify stakeholders:

- What was released?
- What changed?
- Any actions required?

---

## Notes

- Never skip the CHANGELOG update — it is the canonical history of the project.
- Never force-push a release tag.
- If a release introduces breaking changes, the migration notes are mandatory, not optional.
- The release process for AES itself follows this same playbook.
