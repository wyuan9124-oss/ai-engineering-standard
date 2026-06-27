# Architecture Document Contract

Version: 0.4.0

---

# Purpose

Define the minimum required structure and quality bar for an Architecture Document.

Every architecture produced in AES must comply with this contract.

The Architecture Document is the bridge between business requirements (PRD) and implementation (Tasks). It must contain enough detail for a Developer to implement the feature without guessing, but must not contain implementation code.

---

# Required Sections

## 1. Document Information

Must include:

- Document version
- Date
- Author role (Architect)
- Status (Draft / In Review / Approved)
- PRD reference (the PRD this architecture addresses)

---

## 2. Overview

**Purpose:** One-paragraph summary of the technical solution for any technical reader.

Must answer:

- What is the technical approach?
- What are the key design decisions?
- How does this fit into the existing system?

---

## 3. Goals

**Purpose:** Technical objectives that this architecture must achieve.

Must be:

- Derived from the PRD's functional and non-functional requirements
- Measurable (where applicable)
- Prioritized (if goals conflict, which wins?)

Must NOT introduce new business goals. All goals must trace back to the PRD.

---

## 4. Constraints

**Purpose:** Known limitations that shape the design.

Must include:

- Technical constraints (language, framework, platform requirements)
- Resource constraints (budget, timeline, team size)
- Integration constraints (existing systems that must be supported)
- Compliance constraints (regulatory requirements)

---

## 5. System Design

**Purpose:** Describe the solution architecture.

Must include:

### 5.1 Component Diagram

Text-based component description (or ASCII diagram) showing:
- Major components/modules
- Their responsibilities
- Their public interfaces
- How they connect

### 5.2 Component Descriptions

For each component:

| Field | Description |
|-------|-------------|
| **Name** | Component name |
| **Responsibility** | What this component does (one sentence) |
| **Public API** | What other components can call |
| **Dependencies** | What this component depends on |
| **Technology** | Recommended technology (language, library, framework) |

### 5.3 Design Rationale

For each significant design decision:

- What was decided?
- What alternatives were considered?
- Why was this option chosen?
- What are the trade-offs?

---

## 6. Data Design

**Purpose:** Describe data models, storage, and flow.

Must include:

### 6.1 Data Model

Logical data model — entities, attributes, relationships. Technology-agnostic.

### 6.2 Data Flow

How data moves through the system for each key operation.

Format: `[Source] → [Transform] → [Destination]`

### 6.3 Data Storage

- What storage technology is recommended and why
- Data retention policy
- Backup and recovery strategy (if applicable)

---

## 7. API Design

**Purpose:** Define the external and internal API contracts.

Must include for each endpoint:

| Field | Description |
|-------|-------------|
| **Method** | HTTP method or protocol operation |
| **Path** | Endpoint path or operation name |
| **Purpose** | What this endpoint does |
| **Input** | Request parameters, body schema |
| **Output** | Response body schema |
| **Errors** | Possible error responses |
| **Auth** | Authentication/authorization required? |

If the feature has no API surface, state "Not applicable — no API surface" with a one-sentence explanation.

---

## 8. Non-Functional Design

**Purpose:** How the architecture satisfies each NFR from the PRD.

For each NFR category from the PRD:

| NFR | PRD Target | Architecture Approach |
|-----|------------|----------------------|
| Performance | < 500ms p95 | In-memory cache with 5min TTL |

Must NOT state "will be handled during implementation." The architecture must define the approach.

---

## 9. Security Design

**Purpose:** How the architecture addresses security requirements.

Must cover:

- Authentication mechanism
- Authorization model (roles, permissions)
- Data protection approach (encryption at rest, encryption in transit)
- Input validation strategy
- Threat model summary (what are we defending against?)

---

## 10. Module Breakdown

**Purpose:** Decompose the system into implementable modules.

Each module must have:

- Name and responsibility
- Estimated complexity (XS / S / M / L / XL)
- Dependencies on other modules
- Suggested implementation order

---

## 11. Technical Risks

**Purpose:** Identify what could go wrong technically.

Each risk must include:

- Description
- Likelihood (Low / Medium / High)
- Impact (Low / Medium / High)
- Mitigation strategy
- Fallback plan (if mitigation fails)

---

## 12. Technical Dependencies

**Purpose:** Identify external technical dependencies.

Each dependency must include:

- What is depended on (library, service, system)
- Version constraint (if applicable)
- Why it is needed
- What happens if it is unavailable
- License compatibility

---

## 13. Assumptions

**Purpose:** Document technical assumptions not verified during architecture design.

Each assumption must include:

- What is assumed
- Why it is assumed
- Impact if wrong
- Who should validate

---

## 14. Open Technical Questions

**Purpose:** Track unresolved technical questions.

Each question must include:

- The question
- Why it matters for the architecture
- Who can answer it
- Deadline

All open questions must be resolved before Task Breakdown begins.

---

# Output Format

Markdown.

---

# Quality Gates

The Architecture Document must pass two gates:

1. **Architect Self Review:** Architect verifies every required section is complete and every design decision has documented rationale.
2. **PRD Traceability Check:** Every functional requirement from the PRD must be traceable to at least one component in the System Design. Every NFR must be traceable to the Non-Functional Design section.

---

# Section Order

Sections must appear in the order defined above.
