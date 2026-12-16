$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $RepoRoot

Write-Host "AI بالعربي — professional video skills setup" -ForegroundColor Cyan
Write-Host "This installs open-source local skill instructions only."
Write-Host "It does not render, publish, buy credits, or call paid generation APIs."
Write-Host ""

foreach ($tool in @("node", "npm", "git")) {
  if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
    throw "$tool is missing. Install it first, then reopen PowerShell."
  }
}

$nodeVersion = [version]((node -p "process.versions.node").Trim())
if ($nodeVersion -lt [version]"22.19.0") {
  throw "Node.js 22.19+ is required. Current version: $nodeVersion"
}
Write-Host "Node.js: $nodeVersion"
Write-Host "Git: $(git --version)"

foreach ($tool in @("ffmpeg", "ffprobe")) {
  if (Get-Command $tool -ErrorAction SilentlyContinue) {
    Write-Host "$tool found."
  } else {
    Write-Warning "$tool is missing. Skills can be installed, but local video QA/render will not work until it is installed."
  }
}

Write-Host ""
Write-Host "1/3 — Add the explainer-video skills. In the installer, select Claude Code and this project."
npx skills add iart-ai/explainer-video-skills
if ($LASTEXITCODE -ne 0) { throw "Explainer skill installation failed." }

Write-Host ""
Write-Host "2/3 — Add Motion Director (MIT) to this repository."
$motionPath = Join-Path $RepoRoot ".claude/skills/motion-director"
if (Test-Path $motionPath) {
  Write-Host "Motion Director already exists; leaving it untouched: $motionPath"
} else {
  git clone --depth 1 https://github.com/systembuiltbyaj/motion-director.git $motionPath
  if ($LASTEXITCODE -ne 0) { throw "Motion Director clone failed." }
}

Write-Host ""
Write-Host "3/3 — Preview the Agent Video Editing Skills installer."
npx agents-video-editing-skills --agent claude --rules --dry-run
if ($LASTEXITCODE -ne 0) { throw "The video-editing skills dry-run failed. No video-editing skills were installed." }

Write-Host ""
$answer = Read-Host "Install the FFmpeg/audio/captions/export/QA skill pack into this project? Type YES to continue"
if ($answer -ceq "YES") {
  npx agents-video-editing-skills --agent claude --rules
  if ($LASTEXITCODE -ne 0) { throw "Agent Video Editing Skills installer failed." }
} else {
  Write-Host "Skipped the optional video-editing pack. You can run its installer later."
}

Write-Host ""
Write-Host "Setup commands finished. Restart Claude Code and open this repository."
Write-Host "Use /ai-arabi-episode for episodes. HyperFrames remains the only default renderer."
Write-Host "Run npm run doctor inside video-production before attempting a local render."
