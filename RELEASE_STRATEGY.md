# AES Release Strategy

Version: 0.5.0
Status: Active

---

# Purpose

Define the release strategy for AES — how versions are numbered, how releases are executed, and how the release history is maintained.

This document operationalizes the [Release Contract](.ai/contracts/release.md).

---

# Version Numbering

AES follows Semantic Versioning (SemVer): **MAJOR.MINOR.PATCH**.

| Bump | Condition | Example |
|------|-----------|---------|
| MAJOR | Breaking changes to contracts, workflows, or the Constitution | v1.0.0 → v2.0.0 |
| MINOR | New capabilities (new roles, new workflows, contract expansions) | v0.4.0 → v0.5.0 |
| PATCH | Clarifications, bug fixes, template improvements | v0.5.0 → v0.5.1 |

Pre-release suffixes (e.g., `-alpha.1`, `-rc.1`) are not used — AES releases are either stable or in development.

---

# Release Cadence

| Phase | Cadence | Description |
|-------|---------|-------------|
| Active Development | On-demand | Releases happen when sufficient validation evidence exists |
| Stable (v1.0.0+) | Monthly | Predictable monthly releases with release notes |

There is no fixed schedule during Active Development. A release is triggered when:
1. Validation evidence supports the changes (Constitution Principle 9)
2. All candidate goals for the release are complete or explicitly deferred
3. The release checklist is fulfilled

---

# Release Process

```
Validation Complete
    ↓
Review validation findings → Update ROADMAP goals
    ↓
Update VERSION (MAJOR.MINOR.PATCH)
    ↓
Update CHANGELOG (Added / Changed / Deprecated / Removed / Fixed / Security)
    ↓
Update AI-HANDOFF.md
    ↓
Final Audit (Documentation Engineer)
    ↓
Git Commit (format: "release: vX.Y.Z - Theme")
    ↓
Git Tag (format: vX.Y.Z)
    ↓
Push
```

## Step 1: Validation Review

Before any release, review the validation report from the most recent project:

- What findings are P0/P1? They must be addressed in this release or explicitly deferred.
- What recommendations are being accepted? They become release goals.
- What recommendations are being rejected? Document why in DECISIONS.md.

## Step 2: VERSION Update

Update `VERSION` file. The file contains only the version number:

```
X.Y.Z
```

No additional text.

## Step 3: CHANGELOG Update

Add a new section at the top of `CHANGELOG.md`:

```markdown
## vX.Y.Z — Theme

### Added

- [item]

### Changed

- [item]

### Fixed

- [item]
```

Group changes by type: Added, Changed, Deprecated, Removed, Fixed, Security.

Each change must reference its source (validation finding, ADR, PRD, etc.).

## Step 4: AI-HANDOFF Update

Update `.ai/docs/AI-HANDOFF.md`:

- Version header → new version
- What Changed section → summarize this release
- Repository Structure → reflect new files/directories
- Known Gaps → update based on what was resolved
- Immediate Next Task → the next priority

## Step 5: Git Commit

Commit message format:

```
release: vX.Y.Z - Theme

[optional: one-paragraph summary of key changes]
```

## Step 6: Git Tag

Tag format:

```
vX.Y.Z
```

Tag message should mirror the commit message.

---

# Release Checklist

- [ ] VERSION file updated
- [ ] CHANGELOG updated with grouped changes
- [ ] AI-HANDOFF.md updated (version, changes, structure, gaps, next task)
- [ ] ROADMAP.md updated (release history, goal checkboxes)
- [ ] All new files are committed
- [ ] All deleted files are removed from tracking
- [ ] Validation report exists and is referenced
- [ ] Git tag created
- [ ] Git push (when ready)

---

# Current Release

| Field | Value |
|-------|-------|
| Current Version | v0.5.0 |
| Previous Version | v0.4.0 |
| Theme | Memory & Orchestration Foundation |
| Type | MINOR |
| Status | Active Development |

---

# Historical Release Strategy

| Version | Strategy Used | Notes |
|---------|--------------|-------|
| v0.2.0 | Ad-hoc | Initial baseline after first validation |
| v0.3.0 | Ad-hoc | Foundation hardening from v0.2.0 findings |
| v0.4.0 | Ad-hoc | Rules & Agent Ecosystem from v0.3.0 findings |
| v0.5.0 | **Formalized** | First release using this strategy document |

---

`RELEASE_STRATEGY.md` is part of the AES documentation framework.
