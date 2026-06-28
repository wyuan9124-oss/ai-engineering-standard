$testsPassed = 0
$testsFailed = 0
$ErrorActionPreference = "Stop"

function Assert-Equal {
    param($Expected, $Actual, $Message)
    if ($Expected -ne $Actual) {
        throw "$Message -- Expected: '$Expected', Actual: '$Actual'"
    }
}

function Assert-True {
    param($Actual, $Message)
    if (-not $Actual) { throw "$Message -- Expected true, got false" }
}

function Assert-False {
    param($Actual, $Message)
    if ($Actual) { throw "$Message -- Expected false, got true" }
}

function Run-Test {
    param($Name, $ScriptBlock)
    try {
        & $ScriptBlock
        Write-Host "  ✅ $Name" -ForegroundColor Green
        $script:testsPassed++
    } catch {
        Write-Host "  ❌ ${Name}: $testsPassed = 0
$testsFailed = 0
$ErrorActionPreference = "Stop"

function Assert-Equal {
    param($Expected, $Actual, $Message)
    if ($Expected -ne $Actual) {
        throw "$Message -- Expected: '$Expected', Actual: '$Actual'"
    }
}

function Assert-True {
    param($Actual, $Message)
    if (-not $Actual) { throw "$Message -- Expected true, got false" }
}

function Assert-False {
    param($Actual, $Message)
    if ($Actual) { throw "$Message -- Expected false, got true" }
}

function Run-Test {
    param($Name, $ScriptBlock)
    try {
        & $ScriptBlock
        Write-Host "  ✅ $Name" -ForegroundColor Green
        $script:testsPassed++
    } catch {
        Write-Host "  ❌ ${Name}: $_" -ForegroundColor Red
        $script:testsFailed++
    }
}

Write-Host "`n[AES Validation] Running PowerShell Tests..." -ForegroundColor Cyan
Write-Host ""

# Import functions
. (Join-Path $PSScriptRoot "..\src\kebab-case.ps1")

# AC-001: ConvertTo-KebabCase basic
Run-Test "AC-001: ConvertTo-KebabCase 'Hello World' → 'hello-world'" {
    Assert-Equal "hello-world" (ConvertTo-KebabCase "Hello World") "Basic kebab-case"
}

# AC-002: ConvertTo-KebabCase all caps
Run-Test "AC-002: ConvertTo-KebabCase 'ALLCAPS' → 'allcaps'" {
    Assert-Equal "allcaps" (ConvertTo-KebabCase "ALLCAPS") "All caps to lowercase"
}

# AC-003: Test-KebabCase valid
Run-Test "AC-003: Test-KebabCase 'hello-world' → true" {
    Assert-True (Test-KebabCase "hello-world") "Valid kebab-case"
}

# AC-004: Test-KebabCase invalid
Run-Test "AC-004: Test-KebabCase 'Hello World' → false" {
    Assert-False (Test-KebabCase "Hello World") "Invalid kebab-case"
}

# AC-005: Format-MarkdownLink
Run-Test "AC-005: Format-MarkdownLink label and path" {
    Assert-Equal "[docs](docs/readme.md)" (Format-MarkdownLink "docs" "docs/readme.md") "Markdown link"
}

# Additional: Convert empty string
Run-Test "EXTRA: ConvertTo-KebabCase empty string" {
    Assert-Equal "" (ConvertTo-KebabCase "") "Empty string"
}

# Additional: Convert with multiple spaces
Run-Test "EXTRA: ConvertTo-KebabCase multiple spaces" {
    Assert-Equal "a-b-c" (ConvertTo-KebabCase "A  B  C") "Multiple spaces"
}

Write-Host ""
if ($testsFailed -eq 0) {
    Write-Host "[AES Validation] All $testsPassed tests passed." -ForegroundColor Green
} else {
    Write-Host "[AES Validation] $testsFailed test(s) failed." -ForegroundColor Red
}
exit $testsFailed
" -ForegroundColor Red
        $script:testsFailed++
    }
}

Write-Host "`n[AES Validation] Running PowerShell Tests..." -ForegroundColor Cyan
Write-Host ""

# Import functions
. (Join-Path $PSScriptRoot "..\src\kebab-case.ps1")

# AC-001: ConvertTo-KebabCase basic
Run-Test "AC-001: ConvertTo-KebabCase 'Hello World' → 'hello-world'" {
    Assert-Equal "hello-world" (ConvertTo-KebabCase "Hello World") "Basic kebab-case"
}

# AC-002: ConvertTo-KebabCase all caps
Run-Test "AC-002: ConvertTo-KebabCase 'ALLCAPS' → 'allcaps'" {
    Assert-Equal "allcaps" (ConvertTo-KebabCase "ALLCAPS") "All caps to lowercase"
}

# AC-003: Test-KebabCase valid
Run-Test "AC-003: Test-KebabCase 'hello-world' → true" {
    Assert-True (Test-KebabCase "hello-world") "Valid kebab-case"
}

# AC-004: Test-KebabCase invalid
Run-Test "AC-004: Test-KebabCase 'Hello World' → false" {
    Assert-False (Test-KebabCase "Hello World") "Invalid kebab-case"
}

# AC-005: Format-MarkdownLink
Run-Test "AC-005: Format-MarkdownLink label and path" {
    Assert-Equal "[docs](docs/readme.md)" (Format-MarkdownLink "docs" "docs/readme.md") "Markdown link"
}

# Additional: Convert empty string
Run-Test "EXTRA: ConvertTo-KebabCase empty string" {
    Assert-Equal "" (ConvertTo-KebabCase "") "Empty string"
}

# Additional: Convert with multiple spaces
Run-Test "EXTRA: ConvertTo-KebabCase multiple spaces" {
    Assert-Equal "a-b-c" (ConvertTo-KebabCase "A  B  C") "Multiple spaces"
}

Write-Host ""
if ($testsFailed -eq 0) {
    Write-Host "[AES Validation] All $testsPassed tests passed." -ForegroundColor Green
} else {
    Write-Host "[AES Validation] $testsFailed test(s) failed." -ForegroundColor Red
}
exit $testsFailed


