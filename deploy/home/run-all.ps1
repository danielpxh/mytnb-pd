# Starts MyTNB-PD from the command line: backend, frontend and the named tunnel.
# Each runs in its own PowerShell window, so closing your IDE does not stop them.
#
# Usage (from the repository root):
#   powershell -ExecutionPolicy Bypass -File deploy\home\run-all.ps1
#   powershell -ExecutionPolicy Bypass -File deploy\home\run-all.ps1 -SkipBuild
#
# Before the first run: backend\.env filled in, and the named tunnel created
# (see deploy\home\RUNBOOK.md, "Later, when you want it permanent").

param([switch]$SkipBuild)

$ErrorActionPreference = "Stop"
$root = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path
$backend = Join-Path $root "backend"
$frontend = Join-Path $root "frontend"
$cloudflared = "C:\Program Files (x86)\cloudflared\cloudflared.exe"
$tunnelName = "mytnb"

if (-not (Test-Path (Join-Path $backend ".env"))) { throw "Missing backend\.env" }
if (-not (Test-Path $cloudflared)) { throw "cloudflared not found at $cloudflared" }

# Stop early if an old copy is still running on the ports the app needs.
foreach ($port in 3000, 8000) {
    $busy = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    if ($busy) {
        throw "Port $port is already in use. Close the old backend/frontend/tunnel windows (Ctrl+C), then run this again."
    }
}

# Install the backend packages (quick if already installed).
Push-Location $backend
py -3 -m pip install -q -r requirements.txt
Pop-Location

# Build the frontend once, unless told to skip it.
if (-not $SkipBuild) {
    Push-Location $frontend
    npm run build
    Pop-Location
}

function Start-InWindow([string]$title, [string]$command) {
    Start-Process powershell -ArgumentList @(
        "-NoExit", "-Command", "`$host.UI.RawUI.WindowTitle='$title'; $command"
    )
}

# "py -3" is the Windows Python launcher; plain "python" was not on the path in these windows.
Start-InWindow "MyTNB backend" "Set-Location '$backend'; py -3 -m uvicorn app.main:app --host 127.0.0.1 --port 8000"
Start-InWindow "MyTNB frontend" "Set-Location '$frontend'; `$env:TRUST_PROXY_HEADERS='true'; npx next start -H 127.0.0.1 -p 3000"
# Use the permanent named tunnel if its config exists; otherwise a temporary
# quick tunnel (new address each time, no account or domain needed).
$namedConfig = Join-Path $env:USERPROFILE ".cloudflared\config.yml"
if (Test-Path $namedConfig) {
    Start-InWindow "MyTNB tunnel" "& '$cloudflared' tunnel run $tunnelName"
    Write-Host "Using named tunnel '$tunnelName'."
} else {
    Start-InWindow "MyTNB tunnel" "& '$cloudflared' tunnel --url http://localhost:3000"
    Write-Host "No named tunnel set up; using a temporary link. Copy the trycloudflare.com address from the tunnel window."
}

Write-Host ""
Write-Host "Started three windows: backend, frontend, tunnel."
Write-Host "Wait for the tunnel window to say the tunnel is connected, then open the address it shows."
