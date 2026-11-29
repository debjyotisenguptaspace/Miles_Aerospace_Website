# Apply Miles colour map to source files
$projectRoot = "C:\Users\debjy\Downloads\Companies\Aerospace Manufacturing\Web\Miles Aerospace Website - Figma"
# Mapping of old tokens/hex values to new Miles tokens
$map = @{
    '--bg-w'        = '--bg'
    '--accent-w'    = '--accent'
    '--accent2-w'   = '--accent2-w'   # adjust as needed
    '--text-w'      = '--ink'
    '#b58b2f'       = '#f5cd69'       # old gold → Miles gold
    '#011f63'       = '#011f63'       # navy stays the same (already Miles)
    # Add any additional mappings here
}
# Recursively process source files, ignoring hidden folders
Get-ChildItem -Path $projectRoot -Recurse -File -Include *.tsx,*.ts,*.js,*.css,*.html |
  Where-Object { $_.FullName -notmatch '\\.git' -and $_.FullName -notmatch 'node_modules' -and $_.FullName -notmatch '\\.venv' } |
  ForEach-Object {
      $content = [IO.File]::ReadAllText($_.FullName)
      foreach($k in $map.Keys){
          $content = $content -replace [regex]::Escape($k), $map[$k]
      }
      [IO.File]::WriteAllText($_.FullName, $content)
  }
Write-Host "Colour map applied."
