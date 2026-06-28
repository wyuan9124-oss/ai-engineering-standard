#!/usr/bin/env pwsh
# ============================================================
# AES Pre-commit Hook
# Enforces basic Rules compliance before each commit.
# Source: .ai/docs/pre-commit-hooks.md
# ============================================================

# --- Configuration ---
$ALLOWED_FILE_PATTERN = '^[a-z0-9][a-z0-9\-]*\.[a-z]+$'  # kebab-case
$MAX_FILE_SIZE = 1MB
$EXIT_CODE = 0

# Extensions to check for console.log
$SOURCE_EXTENSIONS = @(".ts", ".js", ".tsx", ".jsx", ".py", ".go")

# Patterns that suggest hardcoded secrets
$SECRET_PATTERNS = @(
    '(?i)(password|passwd|pwd)\s*[=:]\s*["''](?!\$|%|env\()',
    '(?i)(api.?key|apikey)\s*[=:]\s*["''](?!\$|%|env\()',
    '(?i)(secret)\s*[=:]\s*["''](?!\$|%|env\()',
    '(?i)(token|access_token|auth_token)\s*[=:]\s*["''](?!\$|%|env\()'
)

Write-Host "`n[AES Pre-commit] Running compliance checks..." -ForegroundColor Cyan

# --- Get staged files ---
$stagedFiles = @(git diff --cached --name-only --diff-filter=ACM)
if ($stagedFiles.Count -eq 0) {
    Write-Host "[AES Pre-commit] No staged files to check." -ForegroundColor Green
    exit 0
}

Write-Host "[AES Pre-commit] Checking $($stagedFiles.Count) staged file(s)...`n" -ForegroundColor Cyan

# --- Check 1: File naming convention ---
Write-Host "  Check 1: File naming convention (kebab-case)..." -ForegroundColor Yellow
$nameViolations = @()
foreach ($file in $stagedFiles) {
    $filename = Split-Path $file -Leaf
    if ($filename -notmatch $ALLOWED_FILE_PATTERN) {
        $nameViolations += $file
    }
}
if ($nameViolations.Count -gt 0) {
    Write-Host "    FAILED: $($nameViolations.Count) file(s) violate naming convention:" -ForegroundColor Red
    foreach ($f in $nameViolations) { Write-Host "      - $f" -ForegroundColor Red }
    # naming violations are warnings, not blockers
}

# --- Check 2: File size ---
Write-Host "  Check 2: File size limit..." -ForegroundColor Yellow
$sizeViolations = @()
foreach ($file in $stagedFiles) {
    $fullPath = Join-Path (Get-Location) $file
    if (Test-Path $fullPath) {
        $size = (Get-Item $fullPath).Length
        if ($size -gt $MAX_FILE_SIZE) {
            $sizeViolations += "$file ($([math]::Round($size/1KB)) KB)"
        }
    }
}
if ($sizeViolations.Count -gt 0) {
    Write-Host "    FAILED: $($sizeViolations.Count) file(s) exceed size limit:" -ForegroundColor Red
    foreach ($f in $sizeViolations) { Write-Host "      - $f" -ForegroundColor Red }
    $EXIT_CODE = 1
}

# --- Check 3: console.log in source files ---
Write-Host "  Check 3: No console.log() in source files..." -ForegroundColor Yellow
$consoleViolations = @()
foreach ($file in $stagedFiles) {
    $ext = [System.IO.Path]::GetExtension($file)
    if ($ext -in $SOURCE_EXTENSIONS -and (Test-Path $file)) {
        $lines = Get-Content $file -ErrorAction SilentlyContinue
        $lineNum = 0
        foreach ($line in $lines) {
            $lineNum++
            if ($line -match 'console\.(log|debug|error|warn)\(.*\)') {
                # Skip test files
                if ($file -notmatch '\.test\.' -and $file -notmatch 'tests?/') {
                    $consoleViolations += "$file`:$lineNum"
                }
            }
        }
    }
}
if ($consoleViolations.Count -gt 0) {
    Write-Host "    FAILED: $($consoleViolations.Count) console.log() found:" -ForegroundColor Red
    foreach ($f in $consoleViolations) { Write-Host "      - $f" -ForegroundColor Red }
    $EXIT_CODE = 1
}

# --- Check 4: Hardcoded secrets ---
Write-Host "  Check 4: No hardcoded secrets..." -ForegroundColor Yellow
$secretViolations = @()
foreach ($file in $stagedFiles) {
    $ext = [System.IO.Path]::GetExtension($file)
    if ($ext -in $SOURCE_EXTENSIONS -and (Test-Path $file)) {
        $content = Get-Content $file -Raw -ErrorAction SilentlyContinue
        if ($content) {
            foreach ($pattern in $SECRET_PATTERNS) {
                if ($content -match $pattern) {
                    $secretViolations += "$file matches: $($Matches[0])"
                }
            }
        }
    }
}
if ($secretViolations.Count -gt 0) {
    Write-Host "    FAILED: $($secretViolations.Count) potential hardcoded secrets:" -ForegroundColor Red
    foreach ($f in $secretViolations) { Write-Host "      - $f" -ForegroundColor Red }
    $EXIT_CODE = 1
}

# --- Check 5: TODO markers ---
Write-Host "  Check 5: No TODO markers without tracking ID..." -ForegroundColor Yellow
$todoViolations = @()
foreach ($file in $stagedFiles) {
    if ($file -match '\.(ts|js|py|go|rs|md)$' -and (Test-Path $file)) {
        $lines = Get-Content $file -ErrorAction SilentlyContinue
        $lineNum = 0
        foreach ($line in $lines) {
            $lineNum++
            if ($line -match '(?i)TODO\b(?!\s*[(-]?\s*(TASK-\d{3}|ISSUE-\d{3}|#\d+))') {
                $todoViolations += "$file`:$lineNum"
            }
        }
    }
}
if ($todoViolations.Count -gt 0) {
    Write-Host "    FAILED: $($todoViolations.Count) TODO(s) without tracking ID:" -ForegroundColor Red
    foreach ($f in $todoViolations) { Write-Host "      - $f" -ForegroundColor Red }
}

# --- Summary ---
Write-Host ""
if ($EXIT_CODE -eq 0) {
    Write-Host "[AES Pre-commit] All checks passed." -ForegroundColor Green
} else {
    Write-Host "[AES Pre-commit] Some checks failed. Fix the issues above or use --no-verify to bypass." -ForegroundColor Red
}
exit $EXIT_CODE
