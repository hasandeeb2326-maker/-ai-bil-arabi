# AI بالعربي — install HyperFrames skills for Claude Code
$ErrorActionPreference = "Stop"

Write-Host "AI بالعربي - HyperFrames skill setup" -ForegroundColor Cyan
Write-Host "This installs the official free core skill instructions into Claude Code."
Write-Host "It does not publish videos or buy generation credits."
Write-Host ""

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw "Node.js is missing. Install Node.js 22.19+ first, then reopen PowerShell."
}
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
  throw "npm is missing. Repair the Node.js installation and reopen PowerShell."
}

const nodeVersion = [version]((node -p "process.versions.node").Trim())
if ($nodeVersion -lt [version]"22.19.0") {
  throw "Node.js 22.19+ is required. Current version: $nodeVersion"
}
Write-Host "Node: $nodeVersion"
Write-Host "npm:  $(npm --version)"
Write-Host ""
Write-Host "In the installer, select Claude Code, then choose Core Skills."
Write-Host "The core set includes hyperframes, hyperframes-cli and media-use."
Write-Host ""

npx skills add heygen-com/hyperframes
if ($LASTEXITCODE -ne 0) {
  throw "The official skill installer did not complete successfully."
}

Write-Host ""
Write-Host "Checking HyperFrames skills..."
npx hyperframes skills check
if ($LASTEXITCODE -ne 0) {
  Write-Warning "Skill check reported a problem. Review the output above."
}

Write-Host ""
Write-Host "Checking local video dependencies..."
npx hyperframes doctor
if ($LASTEXITCODE -ne 0) {
  Write-Warning "Doctor reported missing dependencies. Review the output above."
}

Write-Host ""
Write-Host "Close and reopen Claude Code in the AI بالعربي repository."
Write-Host "Then ask it to use /hyperframes to create a local draft."
