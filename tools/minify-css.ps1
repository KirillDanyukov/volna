# Пересобирает css/styles.min.css из css/styles.css.
# Запускать после любых правок styles.css: powershell -ExecutionPolicy Bypass -File tools/minify-css.ps1

$root = Split-Path -Parent $PSScriptRoot
$src = Join-Path $root "css\styles.css"
$dst = Join-Path $root "css\styles.min.css"

$css = Get-Content -LiteralPath $src -Raw -Encoding UTF8

$css = [System.Text.RegularExpressions.Regex]::Replace($css, '/\*[\s\S]*?\*/', '')
$css = [System.Text.RegularExpressions.Regex]::Replace($css, '\s+', ' ')
$css = [System.Text.RegularExpressions.Regex]::Replace($css, '\s*([{}:;,])\s*', '$1')
$css = [System.Text.RegularExpressions.Regex]::Replace($css, ';}', '}')
$css = $css.Trim()

$enc = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($dst, $css, $enc)

Write-Output "OK: styles.min.css ($($css.Length) bytes)"
