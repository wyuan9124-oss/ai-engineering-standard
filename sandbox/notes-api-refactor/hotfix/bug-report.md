# Bug Report — PUT with null body crashes server

## Description
When a PUT /api/notes/:id request is sent with Content-Type: application/json and body: null, the server crashes with an unhandled TypeError because notesService.update() receives null as the DTO and attempts to access `.title` on null.

## Severity
**Critical** — Server crash. No error handling. Request hangs until timeout.

## Reproduction Steps
1. Start the Notes API server
2. Create a note: POST /api/notes with body {"title":"test"}
3. Send PUT /api/notes/:id with Content-Type: application/json and body: null
4. Server throws: TypeError: Cannot read properties of null (reading "title")

## Expected Behavior
PUT with null body should return 400 Bad Request with JSON error message.

## Actual Behavior
Server crashes with unhandled exception. All subsequent requests fail until server restart.

## Detection
Code review finding RR-001 identified missing input validation as a potential issue. Further investigation revealed this specific crash vector.
