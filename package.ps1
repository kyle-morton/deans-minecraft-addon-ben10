# Packages the add-on packs into .mcpack files and a combined .mcaddon
# Run from the repo root: .\package.ps1

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$out  = Join-Path $root "dist"
if (-not (Test-Path $out)) { New-Item -ItemType Directory $out | Out-Null }

function Pack {
    param([string]$src, [string]$name)
    $zip = Join-Path $out "$name.zip"
    $pack = Join-Path $out "$name.mcpack"
    if (Test-Path $zip)  { Remove-Item $zip }
    if (Test-Path $pack) { Remove-Item $pack }
    Compress-Archive -Path "$root\$src\*" -DestinationPath $zip
    Rename-Item $zip $pack
    Write-Host "Packed $pack"
}

Pack "ben10_behavior_pack"  "ben10_behavior_pack"
Pack "ben10_resource_pack"  "ben10_resource_pack"

# Combine both into a single .mcaddon
$addonZip  = Join-Path $out "ben10_addon.zip"
$addonFile = Join-Path $out "ben10_addon.mcaddon"
if (Test-Path $addonZip)  { Remove-Item $addonZip }
if (Test-Path $addonFile) { Remove-Item $addonFile }
Compress-Archive -Path (Join-Path $out "*.mcpack") -DestinationPath $addonZip
Rename-Item $addonZip $addonFile
Write-Host "Combined addon: $addonFile"
Write-Host ""
Write-Host "Double-click ben10_addon.mcaddon to import into Minecraft Bedrock."
