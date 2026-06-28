function ConvertTo-KebabCase {
    param([string]$Text)
    return $Text.ToLower() -replace '\s+', '-'
}

function Test-KebabCase {
    param([string]$Text)
    return $Text -match '^[a-z0-9][a-z0-9\-]*$'
}

function Format-MarkdownLink {
    param([string]$Label, [string]$Target)
    return "[$Label]($Target)"
}
