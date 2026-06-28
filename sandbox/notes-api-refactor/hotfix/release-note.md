# Emergency Release — PUT null body hotfix

| Field | Value |
|-------|-------|
| Bug | BUG-001: PUT with null body crashes server |
| Severity | Critical |
| Workflow | Hotfix Workflow (7 steps) |
| Date | 2026-06-28 |

## Changes
- MODIFIED: `src/routes/notes.ts` — added body validation middleware for POST/PUT

## Rollback
Revert routes.ts to previous version. Immediate effect.

## Post-Mortem
Scheduled within 24 hours.
