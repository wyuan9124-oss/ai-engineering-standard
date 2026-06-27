# Architecture Design

---

## 1. Document Information

| Field | Value |
|-------|-------|
| Version | 1.0.0 |
| Date | YYYY-MM-DD |
| Author | Architect |
| Status | Draft |
| PRD Reference | [Link to PRD] |

---

## 2. Overview

[One-paragraph summary of the technical solution.]

---

## 3. Goals

| # | Goal | Source (PRD Section) | Priority |
|---|------|----------------------|:---:|
| 1 | | | P0/P1/P2 |
| 2 | | | |

---

## 4. Constraints

| # | Constraint | Type | Impact |
|---|------------|------|--------|
| 1 | | Technical / Resource / Integration / Compliance | |
| 2 | | | |

---

## 5. System Design

### 5.1 Component Diagram

```
[ASCII diagram or text description of components and their connections]
```

### 5.2 Component Descriptions

| Component | Responsibility | Public API | Dependencies | Technology |
|-----------|---------------|------------|--------------|------------|
| | | | | |

### 5.3 Design Rationale

| Decision | Alternatives Considered | Chosen Because | Trade-offs |
|----------|------------------------|----------------|------------|
| | | | |

---

## 6. Data Design

### 6.1 Data Model

| Entity | Attributes | Relationships |
|--------|------------|---------------|
| | | |

### 6.2 Data Flow

```
[Source] → [Transform] → [Destination]
```

### 6.3 Data Storage

| Decision | Rationale |
|----------|-----------|
| Storage technology | |
| Retention policy | |
| Backup strategy | |

---

## 7. API Design

| Method | Path | Purpose | Input | Output | Errors | Auth |
|--------|------|---------|-------|--------|--------|:---:|
| | | | | | | |

---

## 8. Non-Functional Design

| NFR (from PRD) | PRD Target | Architecture Approach |
|----------------|------------|----------------------|
| | | |

---

## 9. Security Design

| Concern | Approach |
|---------|----------|
| Authentication | |
| Authorization | |
| Data Protection | |
| Input Validation | |
| Threat Model | |

---

## 10. Module Breakdown

| # | Module | Responsibility | Complexity | Dependencies | Order |
|---|--------|---------------|:---:|------------|:---:|
| 1 | | | XS/S/M/L/XL | | 1 |
| 2 | | | XS/S/M/L/XL | | 2 |

---

## 11. Technical Risks

| # | Risk | Likelihood | Impact | Mitigation | Fallback |
|---|------|:---:|:---:|------------|----------|
| 1 | | L/M/H | L/M/H | | |
| 2 | | L/M/H | L/M/H | | |

---

## 12. Technical Dependencies

| # | Dependency | Version | Why Needed | If Unavailable | License |
|---|------------|---------|------------|----------------|---------|
| 1 | | | | | |

---

## 13. Assumptions

| # | Assumption | Reason | If Wrong | Validated By |
|---|------------|--------|----------|--------------|
| 1 | | | | |

---

## 14. Open Technical Questions

| # | Question | Why Matters | Who Can Answer | Deadline |
|---|----------|-------------|----------------|----------|
| 1 | | | | |

---

## Quality Gate Checklist

**Architect Self Review:**

- [ ] Every required section is complete
- [ ] Every design decision has documented rationale
- [ ] No implementation code is present (this is design, not code)

**PRD Traceability:**

- [ ] Every functional requirement (FR-XXX) traces to at least one component
- [ ] Every NFR traces to the Non-Functional Design section
- [ ] No requirement from the PRD is unaddressed
