<#
.SYNOPSIS
    Validate a contract document against its JSON Schema.
.DESCRIPTION
    Checks that a Markdown contract document (PRD, Architecture, or Task)
    contains all required sections defined in the corresponding JSON Schema.
    Exits with error code 1 if validation fails.
.PARAMETER SchemaPath
    Path to the JSON Schema file (.ai/schemas/prd.json, task.json, or architecture.json)
.PARAMETER DocumentPath
    Path to the Markdown document to validate
.PARAMETER Verbose
    Show detailed results for each section
.EXAMPLE
    .\validate-contract.ps1 -SchemaPath .ai/schemas/task.json -DocumentPath sandbox/console-log-fix/task.md -Verbose
#>

param(
    [Parameter(Mandatory = $true)]
    [string]$SchemaPath,
    
    [Parameter(Mandatory = $true)]
    [string]$DocumentPath,
    
    [switch]$ShowDetails
)

$ErrorActionPreference = "Stop"

# --- Helper: normalize a property name or heading text for comparison ---
function Normalize-Text {
    param([string]$Text)
    # Remove numbers, dots, special chars, spaces, convert to lowercase
    $normalized = $Text -replace '^\d+\.\s*', ''  # Remove leading "N. "
    $normalized = $normalized -replace '\([^)]*\)', ''  # Strip parenthetical content
    $normalized = $normalized -replace '[^a-zA-Z0-9]', ''  # Remove non-alphanumeric
    $normalized = $normalized.ToLower()
    return $normalized
}

# --- Helper: convert camelCase to space-separated words ---
function Split-CamelCase {
    param([string]$Text)
    $result = $Text -replace '([a-z])([A-Z])', '$1 $2'
    $result = $result -replace '([A-Z])([A-Z][a-z])', '$1 $2'
    return $result
}

# --- Main ---
$scriptName = Split-Path $PSCommandPath -Leaf

if (-not (Test-Path $SchemaPath)) {
    Write-Host "❌ Schema not found: $SchemaPath" -ForegroundColor Red
    exit 1
}
if (-not (Test-Path $DocumentPath)) {
    Write-Host "❌ Document not found: $DocumentPath" -ForegroundColor Red
    exit 1
}

# Parse schema
try {
    $schema = Get-Content $SchemaPath -Raw | ConvertFrom-Json
} catch {
    Write-Host "❌ Invalid JSON Schema: $_" -ForegroundColor Red
    exit 1
}

# Extract required section names from schema properties
$requiredSections = @()
$schema.properties.PSObject.Properties | ForEach-Object {
    $requiredSections += $_.Name
}

Write-Host "`n[AES Contract Validation]" -ForegroundColor Cyan
Write-Host "  Schema:   $(Split-Path $SchemaPath -Leaf)" -ForegroundColor Cyan
Write-Host "  Document: $(Split-Path $DocumentPath -Leaf) ($((Get-Item $DocumentPath).Length / 1KB -as [int]) KB)" -ForegroundColor Cyan
Write-Host "  Required: $($requiredSections.Count) sections`n" -ForegroundColor Cyan

# Parse document headings
$documentContent = Get-Content $DocumentPath -Raw
$headings = @()
$headingRegex = [regex]::new('(?m)^##\s+(.+)$')
$matches = $headingRegex.Matches($documentContent)
foreach ($match in $matches) {
    $headings += $match.Groups[1].Value.Trim()
}

# Build normalized lookup
$headingLookup = @{}
foreach ($heading in $headings) {
    $normalized = Normalize-Text $heading
    $headingLookup[$normalized] = $heading
}

# Check each required section
$allPassed = $true
$passedCount = 0
$failedCount = 0
$notFound = @()

foreach ($section in $requiredSections) {
    # Try direct normalization
    $normalizedSection = Normalize-Text (Split-CamelCase $section)
    
    # Also try variations
    $found = $headingLookup.ContainsKey($normalizedSection)
    
    # If not found, try removing trailing 's' (pluralization)
    if (-not $found -and $normalizedSection.EndsWith('s')) {
        $found = $headingLookup.ContainsKey($normalizedSection.Substring(0, $normalizedSection.Length - 1))
    }
    # Try adding 's'
    if (-not $found) {
        $found = $headingLookup.ContainsKey($normalizedSection + 's')
    }

    if ($found) {
        $passedCount++
        if ($ShowDetails) {
            $headingText = $headingLookup[$normalizedSection]
            Write-Host "  ✅ $section → Found: '$headingText'" -ForegroundColor Green
        }
    } else {
        $failedCount++
        $allPassed = $false
        $notFound += $section
        if ($ShowDetails) {
            Write-Host "  ❌ $section → NOT FOUND" -ForegroundColor Red
        }
    }
}

# Summary
Write-Host ""
Write-Host "  Results: $passedCount/$($requiredSections.Count) sections found" -ForegroundColor $(if ($allPassed) { "Green" } else { "Yellow" })

if ($notFound.Count -gt 0) {
    Write-Host "  Missing sections:" -ForegroundColor Yellow
    foreach ($section in $notFound) {
        Write-Host "    - $section" -ForegroundColor Yellow
    }
    # List available headings for debugging
    Write-Host "  Available headings in document:" -ForegroundColor Gray
    foreach ($heading in $headings | Select-Object -First 20) {
        Write-Host "    - $heading" -ForegroundColor Gray
    }
}

if ($allPassed) {
    Write-Host "`n  ✅ PASS: All required sections present. Compliant with schema." -ForegroundColor Green
    exit 0
} else {
    Write-Host "`n  ❌ FAIL: $failedCount required section(s) missing. Not compliant with schema." -ForegroundColor Red
    exit 1
}

