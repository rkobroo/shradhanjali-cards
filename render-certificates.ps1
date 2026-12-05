# Re-render all Nepali appreciation certificates to PNG + PDF
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path

Get-ChildItem "$dir\prashansa-*.html" | ForEach-Object {
    $n = $_.BaseName
    $uri = 'file:///' + ($_.FullName -replace '\\', '/')
    Write-Host "Rendering $n ..."
    & $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
        --window-size=2100,1500 --virtual-time-budget=4000 `
        --run-all-compositor-stages-before-draw `
        --screenshot="$dir\$n.png" $uri 2>$null
    & $chrome --headless=new --disable-gpu --no-pdf-header-footer `
        --print-to-pdf="$dir\$n.pdf" $uri 2>$null
}

Write-Host "Done. Certificate PNG + PDF regenerated in $dir"
