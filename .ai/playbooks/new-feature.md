# Playbook: New Feature

Version: 0.3.0

---

## Goal

Add a new feature to an existing AES project.

---

## Prerequisites

- Existing project with AES structure
- Approved requirement or feature request
- Understanding of the Feature Workflow

---

## Steps

### 1. Start from the Feature Workflow

Follow `workflows/feature.md` exactly. Do not skip steps.

### 2. Create Feature Directory

```
sandbox/<feature-name>/
    requirement.md
    architecture.md
    task.md
    backend/    (or frontend/, etc.)
```

### 3. Requirement → PRD

Role: **Product Manager**

- Read the requirement.
- Ask clarifying questions if anything is ambiguous.
- Write the PRD using `templates/prd.md`.
- Ensure compliance with `contracts/prd.md`.
- Complete the PM Self Review checklist.

### 4. PM Self Review

Role: **Product Manager**

- Verify no technical implementation details leaked into the PRD.
- Verify all Open Questions are resolved.
- Check every item on the Handoff Checklist.

### 5. Architecture Design

Role: **Architect**

- Read the self-reviewed PRD.
- Identify technical risks and dependencies.
- Design the system using `templates/architecture.md`.
- Ensure compliance with `contracts/architecture.md`.
- If the PRD is insufficient, reject it with specific feedback.

### 6. Task Breakdown

Role: **Architect**

- Break the architecture into implementation tasks.
- Use `templates/task.md` for each task.
- Ensure each task has clear acceptance criteria.

### 7. Implementation

Role: **Developer**

- Implement tasks one at a time.
- Follow the architecture document.
- Write unit tests.
- Do not modify requirements or architecture without discussion.

### 8. Code Review

Role: **Reviewer**

- Review the implementation against the architecture and tasks.
- Check for correctness, maintainability, and AES compliance.
- Write a review report.

### 9. Testing

Role: **QA**

- Test against acceptance criteria from the PRD.
- Write a test report.

### 10. Release

Role: **Documentation Engineer**

- Write release notes.
- Update VERSION and CHANGELOG.
- Create Git tag.

---

## Important Rules

- Never let PM make technical decisions (bcrypt, Redis, JWT, etc.).
- Never let Architect change business requirements.
- Never let Developer skip acceptance criteria.
- Every handoff between roles must include a document that complies with its contract.
