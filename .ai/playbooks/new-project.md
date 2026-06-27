# Playbook: New Project

Version: 0.3.0

---

## Goal

Initialize a new software project following AES standards.

---

## Prerequisites

- Business idea or problem statement
- Access to AI tools that can perform AES roles
- Git repository (can be created during this playbook)

---

## Steps

### 1. Project Initialization

Create the project directory with AES-aligned structure:

```
project-name/
    .ai/
        contracts/   (copy from AES .ai/contracts/)
        templates/   (copy from AES .ai/templates/)
        roles/       (copy from AES .ai/roles/)
        workflows/   (copy from AES .ai/workflows/)
        docs/        (copy Constitution.md and Architecture.md)
    sandbox/
    validation/
    README.md
    VERSION
    CHANGELOG.md
```

### 2. Define Requirement

Write a requirement statement in plain language:

- What problem are you solving?
- Who are the users?
- What does success look like?

Save as `sandbox/<project-name>/requirement.md`.

### 3. Run Feature Workflow

Follow `workflows/feature.md`:

1. PM creates PRD
2. PM performs Self Review
3. Architect designs system
4. Architect breaks down tasks
5. Developer implements
6. Reviewer reviews
7. QA tests
8. Documentation Engineer releases

### 4. Validate

After the first feature is complete:

- Write a validation report in `validation/`
- Identify what worked and what didn't
- Feed findings back into AES improvement

### 5. Release

Follow `contracts/release.md`:

- Update VERSION
- Update CHANGELOG.md
- Create Git tag
- Document migration notes if applicable

---

## Notes

- Start with the smallest possible feature to validate the workflow.
- Do not skip any step in the Feature Workflow on the first run — you need to test every stage.
- Copy AES .ai/ files rather than linking — each project may evolve its standards independently.
