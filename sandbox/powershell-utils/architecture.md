# PowerShell String Utilities — Architecture

**System Design:** Single-module PowerShell script (.ps1) with 3 functions. No external dependencies. Tested with built-in PowerShell assertions.

**Module Breakdown:**
- src/kebab-case.ps1 — ConvertTo-KebabCase, Test-KebabCase, Format-MarkdownLink
- tests/run-tests.ps1 — Test runner with assertion helpers
