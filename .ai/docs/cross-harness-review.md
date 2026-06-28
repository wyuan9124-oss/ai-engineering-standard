# Cross-Harness Review Protocol

Version: 0.6.0
Status: Active

---

# Purpose

Define how two different AI models independently review the same code and produce a merged, higher-confidence review report.

Cross-Harness Review improves review quality by catching blind spots that a single AI model might miss. Different models have different strengths in code analysis — running two independently produces more complete findings.

This is inspired by the [ai-sdlc-framework](https://github.com/ai-sdlc-framework/ai-sdlc) Cross-Harness Review concept.

---

# When to Use

## Recommended

- **High-risk features** — Authentication, authorization, payment, data protection
- **Security-critical code** — Any code flagged by the Security Engineer in a previous review
- **Cross-model validation** — When validating AES compatibility across models
- **Complex changes** — Changes spanning multiple modules with non-trivial interactions
- **First-time use** — The first few reviews in a new project, to calibrate model performance

## Optional

- Standard features with medium complexity
- Non-critical bug fixes
- Documentation-only changes

## Not Needed

- Trivial changes (single-line fixes, typo corrections)
- Greenfield projects still in early setup

---

# Model Selection

Select two AI models from different families:

| Pair | Model A | Model B | Use Case |
|:----:|---------|---------|----------|
| **International + International** | Claude (Anthropic) | GPT (OpenAI) | Maximum coverage — different training data and architecture |
| **International + Domestic** | Claude or GPT | DeepSeek or Qwen | Validate AES model-agnostic claims |
| **Domestic + Domestic** | DeepSeek | Qwen | When international models are unavailable |

Minimum requirement: Two models from different providers. Two instances of the same model do NOT qualify — they share the same blind spots.

## Model Version Tracking

Each cross-harness review MUST record:
- Model A: provider + exact model name/version + date
- Model B: provider + exact model name/version + date
- This enables trend analysis: "Which model pairs find the most Critical issues?"

---

# Execution Flow

```
Developer delivers code
        │
        ├──→ Model A reviews independently
        │       │
        │       └──→ Review Report A (contracts/review.md)
        │
        └──→ Model B reviews independently (no access to Model A\'s report)
                │
                └──→ Review Report B (contracts/review.md)

Both reports delivered
        │
        └──→ Cross-Harness Merge (human or third agent)
                │
                ├──→ Merged Report
                └──→ Final Verdict
```

## Step 1: Independent Review

Both models receive the same inputs:
- Source code (exact same files/diff)
- Architecture Document
- Task Document
- PRD (for context)

Each model produces a Review Report following contracts/review.md:
- 5 required sections (Review Metadata, Scope, Findings, Summary, Reviewer Notes)
- Findings classified by severity (Critical / Major / Minor / Suggestion)
- Findings categorized by dimension (Correctness / Security / Architecture / Maintainability / Test Quality / Completeness)

**Critical rule:** Model B must NOT see Model A's report before completing its own review. This prevents anchoring bias.

## Step 2: Result Comparison

Compare both reports across these dimensions:

| Dimension | How to Compare |
|-----------|---------------|
| **Total findings** | Count per severity level. Difference > 50% → investigate. |
| **Finding overlap** | Which findings appear in BOTH reports? (High confidence) |
| **Finding divergence** | Which findings appear in only ONE report? (Medium/low confidence) |
| **Severity agreement** | Do both models classify the same findings at the same severity? |
| **Verdict agreement** | Do both models reach the same overall verdict? |

## Step 3: Merged Report

Create a Merged Cross-Harness Report with:

### High-Confidence Findings (Both Models Agree)

Findings that appear in both reports. These are the most actionable:
- Same issue identified independently by both models
- Same severity classification
- Action: Must be fixed (same as normal review process)

### Medium-Confidence Findings (One Model Only)

Findings that appear in only one report. These need human judgment:
- Which model has higher accuracy for this type of finding?
- Does the finding pattern match known strengths of that model?
- Action: Flag for human review. Fix if confirmed.

### Discrepancies

Differences between the two reports that need resolution:
- Same finding, different severity → Use the higher severity
- Same finding, different recommendation → Include both recommendations
- Contradictory findings → Flag for human resolution

---

# Verdict Rules

| Model A | Model B | Overall Verdict |
|:-------:|:-------:|-----------------|
| ✅ Approve | ✅ Approve | ✅ **Approve** |
| ✅ Approve | ⚠️ Comments | ✅ **Approve with Comments** (address Model B's concerns) |
| ⚠️ Comments | ⚠️ Comments | ⚠️ **Approve with Comments** |
| ❌ Request Changes | ✅ Approve | ⚠️ **Flag for Human Review** (one model disagrees) |
| ❌ Request Changes | ⚠️ Comments | ❌ **Request Changes** (at least one model identified issues, other didn't fully approve) |
| ❌ Request Changes | ❌ Request Changes | ❌ **Reject** (both models independently found issues) |

---

# Report Format

```markdown
# Cross-Harness Review Report

## Metadata

| Field | Value |
|-------|-------|
| Feature/Task | [Task ID] |
| Model A | [Provider + Version] |
| Model B | [Provider + Version] |
| Date | YYYY-MM-DD |
| Verdict | [Approve / Approve with Comments / Request Changes / Reject] |

## High-Confidence Findings (Both Models)

| ID | Severity | Category | Description |
|:--:|:--------:|:--------:|-------------|
| CH-001 | Major | Correctness | [Description — both models found this] |

## Model A Only Findings

| ID | Severity | Category | Description |
|:--:|:--------:|:--------:|-------------|
| CH-002 | Minor | Maintainability | [Description — only Model A found this] |

## Model B Only Findings

| ID | Severity | Category | Description |
|:--:|:--------:|:--------:|-------------|
| CH-003 | Suggestion | Test Quality | [Description — only Model B found this] |

## Discrepancies

| Finding | Model A | Model B | Resolution |
|---------|:-------:|:-------:|------------|
| [Same issue] | Minor | Major | Use Major (higher severity) |

## Summary

| Metric | Model A | Model B |
|--------|:-------:|:-------:|
| Total findings | [N] | [N] |
| Critical | [N] | [N] |
| Major | [N] | [N] |
| Minor | [N] | [N] |
| Suggestions | [N] | [N] |
| Verdict | [Approve/Changes/Reject] | [Approve/Changes/Reject] |

## Recommendations

[Actions to take based on the merged results]
```

---

# Integration with Feature Workflow

Cross-Harness Review is an **optional enhancement** to Feature Workflow Step 7 (Code Review).

## Standard Process (Default)

Single Reviewer (Step 7) → Security Engineer (Step 8) → QA (Step 9)

## Cross-Harness Process (Optional Enhancement)

```
Step 7: Code Review (Standard)
    ↓
Step 7b: Cross-Harness Review (NEW — optional)
    ├── Model A → Report A
    └── Model B → Report B
    ↓
    Merged Cross-Harness Report
    ↓
Step 8: Security Review
```

## When to Enable

The Architect decides whether cross-harness is needed during Task Breakdown (Step 5).

Enable cross-harness if:
- Feature is classified as high-risk
- Code touches authentication, authorization, or payment
- Security Engineer flagged a previous finding in the same module
- Cross-model validation is part of the release criteria

---

# Quality Gate Impact

Cross-Harness Review does NOT replace the standard gate criteria. It adds an additional layer:

| Gate | Standard | Cross-Harness |
|------|----------|---------------|
| No Critical findings | ✅ Required | ✅ Required (both models) |
| No Major findings | ✅ Required | ✅ Required (both models) |
| All findings resolved | ✅ Required | ✅ Required + discrepancies resolved |
| Verdict | Single Reviewer | Merged verdict (see Verdict Rules) |

---

# Relationship to Other Documents

| Document | Relationship |
|----------|--------------|
| `.ai/docs/cross-model-validation.md` | Cross-Model Validation tests AES compatibility. Cross-Harness Review uses two models to improve review quality. |
| `roles/reviewer.md` | Reviewer performs the standard review. Cross-Harness adds a second independent Review report. |
| `contracts/review.md` | Both models produce reports complying with this contract. |
| `workflows/feature.md` Step 7 | Cross-Harness is an optional enhancement to the Code Review step. |

---

# Related Documents

- roles/reviewer.md
- contracts/review.md
- workflows/feature.md
- .ai/docs/cross-model-validation.md
