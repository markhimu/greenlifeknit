# Builds release/greenlife-api-cpanel.zip: the admin panel + API, ready to extract on cPanel.
# Usage (PowerShell, from the project root greenlifeknit):
#   powershell -ExecutionPolicy Bypass -File backend\deploy\build-release.ps1
# Optional: -Php C:\path\php.exe -Composer C:\path\composer.phar (default: the portable toolchain in .tools)
param(
    [string]$Php = "",
    [string]$Composer = ""
)
$ErrorActionPreference = "Stop"
$backend = Split-Path -Parent $PSScriptRoot
$root = Split-Path -Parent $backend
if (-not $Php) { $Php = Join-Path $root ".tools\php\php.exe"; if (-not (Test-Path $Php)) { $Php = "php" } }
if (-not $Composer) { $Composer = Join-Path $root ".tools\composer.phar" }
if (Test-Path (Join-Path $root ".tools\composer-home")) { $env:COMPOSER_HOME = Join-Path $root ".tools\composer-home" }

$out = Join-Path $root "release"
$stage = Join-Path $out "greenlife-api"
$zip = Join-Path $out "greenlife-api-cpanel.zip"

Write-Host "1/6 Exporting the website's content for the seeder"
Push-Location (Join-Path $root "frontend")
npm run export-content
if ($LASTEXITCODE -ne 0) { throw "npm run export-content failed" }
Pop-Location

Write-Host "2/6 Copying the Laravel app"
if (Test-Path $stage) { Remove-Item $stage -Recurse -Force }
if (Test-Path $zip) { Remove-Item $zip -Force }
New-Item -ItemType Directory -Force $stage | Out-Null
foreach ($d in @("app", "bootstrap", "config", "database", "public", "resources", "routes")) {
    robocopy (Join-Path $backend $d) (Join-Path $stage $d) /E /NFL /NDL /NJH /NJS /XD storage /XF database.sqlite "*.sqlite-journal" | Out-Null
}
foreach ($f in @("artisan", "composer.json", "composer.lock", ".htaccess")) { Copy-Item (Join-Path $backend $f) $stage }
Get-ChildItem (Join-Path $stage "bootstrap\cache") -Filter *.php -ErrorAction SilentlyContinue | Remove-Item -Force
# empty folders are not kept in a zip, so each gets a placeholder file
foreach ($d in @("app\private", "app\public", "framework\cache\data", "framework\sessions", "framework\views", "logs", "..\bootstrap\cache", "..\public\storage\uploads")) {
    $dir = Join-Path $stage "storage\$d"
    New-Item -ItemType Directory -Force $dir | Out-Null
    New-Item -ItemType File -Force (Join-Path $dir ".gitkeep") | Out-Null
}

Write-Host "3/6 Copying the website's photos, videos and PDF (the admin panel shows and replaces them)"
# uploads live in public/storage on the server (PUBLIC_DISK_ROOT); "site/..." mirrors frontend/public
$site = Join-Path $stage "public\storage\site"
$pub = Join-Path $root "frontend\public"
robocopy (Join-Path $pub "images") (Join-Path $site "images") /E /NFL /NDL /NJH /NJS /XF "*-sm.webp" | Out-Null
robocopy (Join-Path $pub "video") (Join-Path $site "video") /E /NFL /NDL /NJH /NJS | Out-Null
robocopy (Join-Path $pub "downloads") (Join-Path $site "downloads") /E /NFL /NDL /NJH /NJS | Out-Null
Copy-Item (Join-Path $pub "favicon.png") $site

Write-Host "4/6 Installing PHP packages without dev tools"
Push-Location $stage
& $Php $Composer install --no-dev --optimize-autoloader --no-interaction --no-scripts
if ($LASTEXITCODE -ne 0) { throw "composer install failed" }
& $Php artisan package:discover --ansi | Out-Null
& $Php artisan filament:assets --ansi | Out-Null
if ($LASTEXITCODE -ne 0) { throw "filament:assets failed" }
Pop-Location

Write-Host "5/6 Writing .env with a new APP_KEY and a one-time setup token"
$bytes = New-Object byte[] 32; [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$key = "base64:" + [Convert]::ToBase64String($bytes)
$tokenBytes = New-Object byte[] 16; [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($tokenBytes)
$token = -join ($tokenBytes | ForEach-Object { $_.ToString("x2") })
$envText = (Get-Content (Join-Path $PSScriptRoot "env.production") -Raw).Replace("__APP_KEY__", $key).Replace("__INSTALL_TOKEN__", $token)
[System.IO.File]::WriteAllText((Join-Path $stage ".env"), $envText, (New-Object System.Text.UTF8Encoding $false))

Write-Host "6/6 Zipping"
# entries are added one by one with "/" separators: Windows PowerShell's CreateFromDirectory writes "\",
# which Linux (cPanel) extracts as file names like "app\Models\User.php"
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [System.IO.Compression.ZipFile]::Open($zip, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    $base = (Resolve-Path $stage).Path.TrimEnd('\') + '\'
    foreach ($file in Get-ChildItem $stage -Recurse -File -Force) {
        $entry = $file.FullName.Substring($base.Length).Replace('\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $file.FullName, $entry, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null
    }
} finally { $archive.Dispose() }
$notes = @"
Green Life admin panel + API for cPanel ($(Get-Date -Format 'yyyy-MM-dd HH:mm'))
Zip: greenlife-api-cpanel.zip
One-time setup link (after the database details are in .env):
  https://api.greenlifeknittex.com/install/$token
  (change the domain if the API lives somewhere else)
Full steps: DEPLOY-BN.md in the project folder.
"@
[System.IO.File]::WriteAllText((Join-Path $out "SETUP-LINK.txt"), $notes, (New-Object System.Text.UTF8Encoding $false))
Write-Host ("Done: " + $zip + " (" + [math]::Round((Get-Item $zip).Length / 1MB, 1) + " MB)")
Write-Host ("Setup link: https://api.greenlifeknittex.com/install/" + $token)
