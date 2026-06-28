# Cross-Model Validation Protocol

Version: 0.5.0
Status: Active

---

# Purpose

Define a protocol for validating AES compatibility across different AI models.

AES is designed to be model-agnostic — any compatible AI model should be able to execute any AES workflow within its role boundaries. This protocol defines how to verify that claim through structured comparison.

---

# Core Principle

**AES outputs must be comparable across models.**

Two different AI models executing the same workflow step with the same inputs should produce outputs that are:
- Structurally equivalent (same sections, same format)
- Functionally equivalent (same decisions, same quality bar)
- Comparable in quality (similar finding rates, similar accuracy)

---

# Validation Scenarios

## Scenario 1: Same Feature, Different Models

Run the same feature through the same workflow step using two different AI models.

### Setup

| Parameter | Value |
|-----------|-------|
| Feature | A single, well-defined feature (e.g., "User Login") |
| Workflow Step | One step, executed independently by each model |
| Input | Identical requirement/input document for both models |
| Models | At least 2 different AI models (e.g., Claude + GPT, or International + Domestic) |
| Output | One output per model per step |

### Comparison Criteria

| Criterion | How to Measure | Pass Condition |
|-----------|---------------|----------------|
| Structural compliance | Does the output conform to the relevant Contract? | Both outputs are Contract-compliant |
| Information completeness | Does the output contain all required information? | Both outputs have all required sections |
| Decision alignment | Do both models make the same technical decisions? | Core decisions are consistent; acceptable differences in non-critical details |
| Finding rate | Do both models identify similar numbers and types of issues? | Finding rate differs by < 50% |
| Gate pass rate | Do both models pass/fail the same gates? | Same gate outcome for both |

### Report Format

```md
# Cross-Model Validation Report

## Scenario
Same Feature, Different Models

## Feature
[Feature name]

## Step
[Workflow step]

## Models
- Model A: [name/version]
- Model B: [name/version]

## Results

| Criterion | Model A | Model B | Verdict |
|-----------|:------:|:------:|:-------:|
| Structural compliance | ✅ Pass | ✅ Pass | PASS |
| Information completeness | ✅ Pass | ✅ Pass | PASS |
| Decision alignment | — | — | [Major diff / Minor diff / Consistent] |
| Finding rate | 4 findings | 6 findings | WITHIN RANGE |
| Gate pass rate | ✅ Pass | ✅ Pass | PASS |

## Key Differences

[List any notable differences between the two outputs]

## Verdict

[PASS / FAIL / PASS WITH NOTES]

## Recommendations

[Actions to improve AES compatibility]
```

---

## Scenario 2: Full Workflow, Different Models

Run the same feature through the complete 10-step workflow, alternating models between steps.

### Setup

| Parameter | Value |
|-----------|-------|
| Feature | A complete feature requiring all workflow steps |
| Workflow | Full Feature Workflow (Steps 1-10) |
| Model Assignment | Alternate models per step or per role |
| Models | At least 2 different AI models |
| Duration | One continuous session per model assignment |

### Model Assignment Strategies

| Strategy | Description | Best For |
|----------|-------------|----------|
| **Per-step alternation** | Model A does Step 1-2, Model B does Step 3-4, Model A does Step 5-6, etc. | Testing handoff quality between models |
| **Per-role assignment** | Model A is PM + QA, Model B is Architect + Reviewer + Security Engineer | Testing role separation across models |
| **Full-project swap** | Model A does the entire feature, then Model B redoes the same feature | Testing output reproducibility |

### Comparison Criteria

| Criterion | How to Measure | Pass Condition |
|-----------|---------------|----------------|
| End-to-end completeness | Does the feature produce all required artifacts? | All artifacts present for both approaches |
| Handoff quality | Does the next model understand the previous model's output? | No clarification needed between steps |
| Gate consistency | Do all gates pass regardless of which model produced the input? | Same gate outcomes |
| Artifact quality | Comparable quality across all artifacts | Similar finding rates, no structural differences |

### Report Format

Same as Scenario 1, extended with an artifact matrix:

```md
## Artifact Comparison

| Artifact | Model A | Model B | Quality Gap |
|----------|:------:|:------:|:-----------:|
| PRD | ✅ Complete | ✅ Complete | None |
| Architecture | ✅ Complete | ✅ Complete | Minor (arch pattern choice) |
| Source Code | ✅ Tests pass | ✅ Tests pass | None |
| Review Report | 4 findings | 5 findings | Minor |
| Validation Report | ✅ Go | ✅ Go | None |
```

---

# Validation Protocol

## Step 1: Select Scenario

Choose Scenario 1 or Scenario 2 based on validation goals:
- **Scenario 1:** Quick validation of a specific step or role
- **Scenario 2:** Full end-to-end validation of the complete workflow

## Step 2: Prepare Inputs

Create or reuse an existing feature requirement. The input must be:
- Available in a file (not in chat history)
- Self-contained (no dependency on previous conversation context)
- Representative (similar complexity to real project features)

## Step 3: Execute

For each model:
1. Reset to a clean starting state (fresh project directory)
2. Provide only the input file and AES framework files
3. Execute the assigned workflow step(s)
4. Collect all output files
5. Do NOT provide feedback or corrections during execution

## Step 4: Compare

Using the comparison criteria from the selected scenario:
1. Check structural compliance against applicable Contracts
2. Compare information completeness
3. Identify decision alignment or divergence
4. Count and classify findings
5. Check gate outcomes

## Step 5: Report

Write a Cross-Model Validation Report including:
- Scenario description
- Models used (name, version, date)
- Comparison results table
- Key differences
- Verdict
- Recommendations for AES improvement

## Step 6: Act

Based on the validation report:
- If structural compliance differs → update Contract to reduce ambiguity
- If decision alignment diverges → check if ADR or guidance is missing
- If finding rates differ significantly → investigate whether rules/templates need clarification
- If gate outcomes differ → investigate whether gate criteria are objective enough

---

# Success Criteria

Cross-model validation is successful when:

1. Both models produce Contract-compliant outputs for the same input
2. Both models pass the same Quality Gates
3. Finding rates are within 50% of each other
4. No structural differences that would prevent automated processing
5. Recommendations for AES improvement are documented

Cross-model validation is NOT about proving one model is "better." It is about proving AES is **model-agnostic** — any compatible model can participate.

---

# Related Documents

- .ai/docs/orchestration.md (multi-agent coordination)
- MEMORY.md (structured memory system)
- .ai/contracts/ (all contracts define structural compliance)
- validation/ (existing validation reports)
- .ai/docs/AI-HANDOFF.md (per-session handoff)
