param(
  [string]$InputPath = 'docs/site-guidebook.txt',
  [string]$OutputPath = 'docs/Vishwakarma-Website-Guidebook.pdf'
)

$ErrorActionPreference = 'Stop'

function Escape-PdfText {
  param([string]$Text)
  $Text.Replace('\', '\\').Replace('(', '\(').Replace(')', '\)')
}

function Wrap-Line {
  param(
    [string]$Text,
    [int]$MaxChars = 88
  )

  if ($null -eq $Text -or $Text.Trim().Length -eq 0) {
    return @('')
  }

  $normalized = $Text -replace "`t", '    '
  if ($normalized.Length -le $MaxChars) {
    return @($normalized)
  }

  $words = $normalized -split '\s+'
  $lines = New-Object System.Collections.Generic.List[string]
  $current = ''

  foreach ($word in $words) {
    if ($word.Length -gt $MaxChars) {
      if ($current.Length -gt 0) {
        $lines.Add($current) | Out-Null
        $current = ''
      }

      $index = 0
      while ($index -lt $word.Length) {
        $take = [Math]::Min($MaxChars, $word.Length - $index)
        $lines.Add($word.Substring($index, $take)) | Out-Null
        $index += $take
      }
      continue
    }

    if ($current.Length -eq 0) {
      $current = $word
    } elseif (($current.Length + 1 + $word.Length) -le $MaxChars) {
      $current = "$current $word"
    } else {
      $lines.Add($current) | Out-Null
      $current = $word
    }
  }

  if ($current.Length -gt 0) {
    $lines.Add($current) | Out-Null
  }

  return $lines
}

function Add-PdfObject {
  param(
    [System.Collections.Generic.List[string]]$Objects,
    [string]$Content
  )

  $Objects.Add($Content) | Out-Null
  return $Objects.Count
}

$inputLines = Get-Content -Path $InputPath
$wrappedLines = New-Object System.Collections.Generic.List[string]

foreach ($line in $inputLines) {
  foreach ($segment in (Wrap-Line -Text $line -MaxChars 88)) {
    $wrappedLines.Add($segment) | Out-Null
  }
}

$pageWidth = 595
$pageHeight = 842
$marginLeft = 48
$marginTop = 58
$fontSize = 11
$leading = 15
$linesPerPage = 47

$pages = New-Object System.Collections.Generic.List[object]
for ($i = 0; $i -lt $wrappedLines.Count; $i += $linesPerPage) {
  $count = [Math]::Min($linesPerPage, $wrappedLines.Count - $i)
  $pages.Add($wrappedLines.GetRange($i, $count)) | Out-Null
}

$objects = New-Object System.Collections.Generic.List[string]
$null = Add-PdfObject -Objects $objects -Content '<< /Type /Catalog /Pages 2 0 R >>'
$null = Add-PdfObject -Objects $objects -Content '<< /Type /Pages /Kids [] /Count 0 >>'

$pageObjectIds = New-Object System.Collections.Generic.List[int]

foreach ($page in $pages) {
  $streamLines = New-Object System.Collections.Generic.List[string]
  $streamLines.Add('BT') | Out-Null
  $streamLines.Add("/F1 $fontSize Tf") | Out-Null
  $streamLines.Add("$marginLeft " + ($pageHeight - $marginTop) + ' Td') | Out-Null

  $first = $true
  foreach ($line in $page) {
    if (-not $first) {
      $streamLines.Add("0 -$leading Td") | Out-Null
    }
    $streamLines.Add("(" + (Escape-PdfText $line) + ") Tj") | Out-Null
    $first = $false
  }

  $streamLines.Add('ET') | Out-Null
  $streamText = ($streamLines -join "`n")
  $streamLength = [System.Text.Encoding]::ASCII.GetByteCount($streamText)
  $contentId = Add-PdfObject -Objects $objects -Content ("<< /Length $streamLength >>`nstream`n$streamText`nendstream")

  $futureFontId = (2 * $pages.Count) + 3
  $pageId = Add-PdfObject -Objects $objects -Content ("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 $pageWidth $pageHeight] /Resources << /Font << /F1 $futureFontId 0 R >> >> /Contents $contentId 0 R >>")
  $pageObjectIds.Add($pageId) | Out-Null
}

$fontId = Add-PdfObject -Objects $objects -Content '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'
$kids = ($pageObjectIds | ForEach-Object { "$_ 0 R" }) -join ' '
$objects[1] = "<< /Type /Pages /Kids [ $kids ] /Count $($pageObjectIds.Count) >>"

$builder = New-Object System.Text.StringBuilder
[void]$builder.AppendLine('%PDF-1.4')
$offsets = New-Object System.Collections.Generic.List[int]
$offsets.Add(0) | Out-Null

for ($index = 0; $index -lt $objects.Count; $index++) {
  $offsets.Add([System.Text.Encoding]::ASCII.GetByteCount($builder.ToString())) | Out-Null
  [void]$builder.AppendLine("$($index + 1) 0 obj")
  [void]$builder.AppendLine($objects[$index])
  [void]$builder.AppendLine('endobj')
}

$xrefOffset = [System.Text.Encoding]::ASCII.GetByteCount($builder.ToString())
[void]$builder.AppendLine('xref')
[void]$builder.AppendLine("0 $($objects.Count + 1)")
[void]$builder.AppendLine('0000000000 65535 f ')
for ($index = 1; $index -le $objects.Count; $index++) {
  [void]$builder.AppendLine(("{0:d10} 00000 n " -f $offsets[$index]))
}
[void]$builder.AppendLine('trailer')
[void]$builder.AppendLine("<< /Size $($objects.Count + 1) /Root 1 0 R >>")
[void]$builder.AppendLine('startxref')
[void]$builder.AppendLine("$xrefOffset")
[void]$builder.Append('%%EOF')

$outputFullPath = Join-Path (Get-Location) $OutputPath
$outputDirectory = Split-Path -Parent $outputFullPath
if (-not (Test-Path $outputDirectory)) {
  New-Item -ItemType Directory -Force -Path $outputDirectory | Out-Null
}

$ascii = [System.Text.Encoding]::ASCII.GetBytes($builder.ToString())
[System.IO.File]::WriteAllBytes($outputFullPath, $ascii)
Write-Output "Created PDF: $OutputPath"
Write-Output "Pages: $($pageObjectIds.Count)"
Write-Output "FontObject: $fontId"
