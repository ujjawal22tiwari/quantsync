$f = 'c:\Users\ujjaw\OneDrive\Desktop\quamtomcore\ad.html'
$lines = Get-Content $f
# Find the FIRST </html> occurrence
$idx = 0
for ($i = 0; $i -lt $lines.Length; $i++) {
    if ($lines[$i] -match '</html>') { $idx = $i; break }
}
$lines[0..$idx] | Set-Content $f -Encoding UTF8
Write-Host "Done. Total lines: $($idx + 1)"
