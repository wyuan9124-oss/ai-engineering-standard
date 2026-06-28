## PowerShell String Utilities — PRD

**Overview:** A set of PowerShell functions for string manipulation relevant to AES: kebab-case conversion, validation, and markdown link formatting. Validates AES multi-tech-stack support using PowerShell.

**Functional Requirements:**
FR-001: ConvertTo-KebabCase converts a string to kebab-case (lowercase, hyphens)
FR-002: Test-KebabCase validates if a string matches kebab-case format
FR-003: Format-MarkdownLink creates a markdown link from label and target

**Acceptance Criteria:**
AC-001: ConvertTo-KebabCase "Hello World" returns "hello-world"
AC-002: ConvertTo-KebabCase "ALLCAPS" returns "allcaps"
AC-003: Test-KebabCase "hello-world" returns $true
AC-004: Test-KebabCase "Hello World" returns $false
AC-005: Format-MarkdownLink with label and path returns "[label](path)"
