# Run this in PowerShell from the project folder:
#   .\add-videos.ps1 "C:\Users\YOU\Downloads\NB Videos"
# It copies your videos into public\videos with the names the website expects.
param([string]$Source = "$HOME\Downloads\NB Videos")
$dest = Join-Path $PSScriptRoot "public\videos"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$map = [ordered]@{
  "Smooth and simple transition edit*"          = "smooth-and-simple-edit.mp4"
  "Food*Product Promotional Edit*"              = "food-product-promotional-edit.mp4"
  "Self fancy edit*"                            = "self-fancy-edit.mp4"
  "Cinematic Character Edit*"                   = "cinematic-character-edit.mp4"
  "Time remap*3D Motion Design*"                = "time-remap-3d-motion-design-animation.mp4"
  "color grading + wedding match cut edit*"     = "wedding-match-cut-edit.mp4"
  "Motion Graphics*Visual Effects*"             = "motion-graphics-visual-effects.mp4"
  "Brand promotional edit*"                     = "brand-promotional-edit.mp4"
  "Celebration edit for 1k*"                    = "celebration-edit-for-1k.mp4"
  "3d camera edit*"                             = "3d-camera-edit.mp4"
  "3d object edit*"                             = "3d-object-edit.mp4"
}
foreach ($k in $map.Keys) {
  $f = Get-ChildItem -LiteralPath $Source -Filter "$k.mp4" -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($f) { Copy-Item $f.FullName (Join-Path $dest $map[$k]) -Force; Write-Host "OK   $($f.Name) -> $($map[$k])" }
  else { Write-Host "MISS $k" -ForegroundColor Yellow }
}
# plain "color grading.mp4" (exact name, not the wedding one)
$cg = Join-Path $Source "color grading.mp4"
if (Test-Path -LiteralPath $cg) { Copy-Item -LiteralPath $cg (Join-Path $dest "color-grading.mp4") -Force; Write-Host "OK   color grading.mp4 -> color-grading.mp4" }
else { Write-Host "MISS color grading.mp4" -ForegroundColor Yellow }
