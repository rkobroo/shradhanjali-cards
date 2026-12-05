# Re-render all Nepali pramaan patra certificates to PNG + PDF
$chrome = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path

Get-ChildItem "$dir\pramaan-*.html" | ForEach-Object {
    $n = $_.BaseName
    $uri = 'file:///' + ($_.FullName -replace '\\', '/')
    Write-Host "Rendering $n ..."
    & $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
        --window-size=2100,1485 --virtual-time-budget=4000 `
        --run-all-compositor-stages-before-draw `
        --screenshot="$dir\$n.png" $uri
    & $chrome --headless=new --disable-gpu --no-pdf-header-footer `
        --print-to-pdf="$dir\$n.pdf" $uri
}

Write-Host "Done. Pramaan Patra PNG + PDF regenerated in $dir"
