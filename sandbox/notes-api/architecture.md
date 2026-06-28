# Notes API — Architecture Document

Version: 1.0.0

## 1. Document Information
| Field | Value |
|-------|-------|
| Version | 1.0.0 |
| Date | 2026-06-28 |
| Author | Architect |
| Status | Approved |

## 2. Overview
Single-module Node.js/TypeScript REST API for managing personal notes. In-memory storage. Express server.

## 3. Goals
- Provide CRUD operations for notes
- Validate inputs at system boundary
- Return consistent JSON responses

## 4. Constraints
- Node.js 20+ runtime
- TypeScript strict mode
- No external database

## 5. System Design
Express server on port 3000. Routes handled by notes router. In-memory store in NotesService singleton.

## 6. Data Design
Note type: { id: string, title: string, content: string, createdAt: Date, updatedAt: Date }
Storage: Map<string, Note> in memory. Data lost on restart.

## 7. API Design
POST /api/notes — Create note. Body: { title, content? }
GET /api/notes — List all notes
GET /api/notes/:id — Get one note
PUT /api/notes/:id — Update note. Body: { title?, content? }
DELETE /api/notes/:id — Delete note

## 8. Module Breakdown
- types/note.ts — Note interface + CreateNoteDto, UpdateNoteDto
- services/notes.ts — NotesService class with in-memory Map
- routes/notes.ts — Express router with CRUD handlers
- index.ts — Express app setup and server start

## 9. Technical Risks
In-memory storage means data loss on restart. Acceptable for validation.

## 10. Technical Dependencies
express, uuid, cors. Dev: typescript, vitest, @types/express, tsx.

## 11-14. Assumptions & Open Questions
None.
