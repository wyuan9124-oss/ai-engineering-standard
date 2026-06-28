# Notes API — Product Requirement Document

Version: 1.0.0

## 1. Document Information
| Field | Value |
|-------|-------|
| Version | 1.0.0 |
| Date | 2026-06-28 |
| Author | Product Manager |
| Status | Approved |

## 2. Overview
A simple REST API for managing personal notes. Users can create, list, get, update, and delete text notes. Built with Node.js and TypeScript, stored in memory. This is a validation project for AES v0.7.0.

## 3. Business Goal
Provide a minimal working API that demonstrates the complete AES Feature Workflow end-to-end. Success metric: all 10 workflow steps completed with passing tests.

## 4. Problem Statement
Users need a simple way to store and retrieve text notes through an API. Today there is no such service available.

## 5. Scope
In Scope: Create note, list all notes, get one note, update note, delete note. All notes stored in memory.
Out of Scope: User authentication, persistence to disk/database, sharing notes, rich text formatting.

## 6. Functional Requirements
FR-001: When a client sends a POST /api/notes request with a JSON body containing title and content, the system creates a new note and returns it with a unique ID and timestamps.
FR-002: When a client sends GET /api/notes, the system returns an array of all notes.
FR-003: When a client sends GET /api/notes/:id, the system returns the note with that ID or a 404 error.
FR-004: When a client sends PUT /api/notes/:id with title/content, the system updates and returns the note, or 404 if not found.
FR-005: When a client sends DELETE /api/notes/:id, the system removes the note and returns 204.

## 7. Business Rules
- Note IDs are auto-generated UUIDs
- Each note has: id, title, content, createdAt, updatedAt
- Title is required (minimum 1 character)
- Content is optional (defaults to empty string)
- Updated notes refresh the updatedAt timestamp

## 8. User Stories
As an API client, I want to create a note so that I can save information.
As an API client, I want to list notes so that I can see all saved items.
As an API client, I want to get a specific note so that I can read its content.
As an API client, I want to update a note so that I can correct or add information.
As an API client, I want to delete a note so that I can remove outdated information.

## 9. Non-Functional Requirements
Performance: All endpoints must respond within 200ms.
Reliability: Service must handle concurrent requests without data loss.
Usability: All responses in JSON format with appropriate HTTP status codes.

## 10. Acceptance Criteria
AC-001: When a valid POST /api/notes request is sent, the response status is 201 and the body contains the created note with id, title, content, createdAt, updatedAt.
AC-002: When GET /api/notes is called, the response status is 200 and the body is an array.
AC-003: When GET /api/notes/:id is called with an existing ID, the response status is 200 and the body contains the matching note.
AC-004: When GET /api/notes/:id is called with a non-existent ID, the response status is 404.
AC-005: When PUT /api/notes/:id is called with an existing ID, the response status is 200 and the body contains the updated note.
AC-006: When DELETE /api/notes/:id is called with an existing ID, the response status is 204.
AC-007: When POST /api/notes is called without a title, the response status is 400.

## 11. Risks
Tight timeline for implementation may limit code quality. Mitigation: use AES SKILL-002 (nodejs-backend) rules.

## 12. Dependencies
Node.js 20+ LTS runtime. No external services required.

## 13. Assumptions
ASM-001: In-memory storage is sufficient for validation. If wrong: data is lost on restart.

## 14. Open Questions
None resolved.

## 15. Handoff Checklist
- [x] Document information complete
- [x] Functional requirements are singular and testable
- [x] Acceptance criteria are binary and verifiable
- [x] No technical implementation details
