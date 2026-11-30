<#
.SYNOPSIS
    AI Middleware Automated Windows Installer & Environment Provisioner.
.DESCRIPTION
    Validates Python 3.10+, Node.js/npm, builds .venv, installs dependencies,
    generates the .ai_middleware.key, registers 15-day trial, and sets up Desktop shortcuts.
#>

param(
    [string]$Bundle = "core"
)

$ErrorActionPreference = "Stop"

Write-Host "=======================================================" -ForegroundColor Cyan
Write-Host "   AI MIDDLEWARE AUTOMATED WINDOWS INSTALLER" -ForegroundColor White
Write-Host "=======================================================" -ForegroundColor Cyan

$RootDir = Split-Path -Parent $PSScriptRoot
Set-Location $RootDir

# 1. Check Python
Write-Host "[1/6] Checking Python runtime..." -ForegroundColor Yellow
try {
    $pythonVer = & python --version 2>&1
    Write-Host "  Found $pythonVer" -ForegroundColor Green
} catch {
    Write-Host "  [ERROR] Python is not found on PATH. Please install Python 3.10+ from python.org" -ForegroundColor Red
    exit 1
}

# 2. Check Node & NPM
Write-Host "[2/6] Checking Node.js & npm..." -ForegroundColor Yellow
try {
    $nodeVer = & node --version 2>&1
    $npmVer = & npm --version 2>&1
    Write-Host "  Found Node $nodeVer, npm $npmVer" -ForegroundColor Green
} catch {
    Write-Host "  [WARN] Node/npm not detected. Desktop UI building will require Node.js." -ForegroundColor Yellow
}

# 3. Create Virtualenv
Write-Host "[3/6] Configuring Python Virtual Environment (.venv)..." -ForegroundColor Yellow
if (-not (Test-Path "$RootDir\.venv")) {
    & python -m venv "$RootDir\.venv"
    Write-Host "  Created virtual environment in $RootDir\.venv" -ForegroundColor Green
} else {
    Write-Host "  Existing .venv detected." -ForegroundColor Green
}

$venvPython = "$RootDir\.venv\Scripts\python.exe"
$venvPip = "$RootDir\.venv\Scripts\pip.exe"
if (-not (Test-Path $venvPython)) {
    $venvPython = "python"
    $venvPip = "pip"
}

# 4. Install Dependencies
Write-Host "[4/6] Installing Python packages..." -ForegroundColor Yellow
try {
    & $venvPython -m pip --version 2>&1 | Out-Null
} catch {
    Write-Host "  Bootstrapping pip via ensurepip..." -ForegroundColor Yellow
    & $venvPython -m ensurepip --upgrade --default-pip
}
& $venvPython -m pip install --upgrade pip --quiet

$wheels = Get-ChildItem -Path "$RootDir\dist\*.whl" -ErrorAction SilentlyContinue
if ($wheels -and $wheels.Count -gt 0) {
    Write-Host "  Installing from pre-built distribution wheels in dist/ ($($wheels.Count) wheel(s))..." -ForegroundColor Yellow
    foreach ($w in $wheels) {
        & $venvPython -m pip install $w.FullName --quiet
    }
} elseif (Test-Path "$RootDir\pyproject.toml") {
    Write-Host "  Installing in editable mode from pyproject.toml..." -ForegroundColor Yellow
    & $venvPython -m pip install -e . --quiet
} elseif (Test-Path "$RootDir\requirements.txt") {
    & $venvPython -m pip install -r "$RootDir\requirements.txt" --quiet
}
Write-Host "  Python package dependencies installed successfully." -ForegroundColor Green

# Configure FreeToken MoE co-execution CLI (ft)
$ftDir = Join-Path $RootDir "FreeToken-main"
if (Test-Path $ftDir) {
    Write-Host "  Configuring FreeToken MoE co-execution CLI (ft)..." -ForegroundColor Yellow
    $ftPy = Join-Path $ftDir "python"
    $scriptsDir = Join-Path $RootDir ".venv\Scripts"
    if (Test-Path $scriptsDir) {
        Set-Content -Path (Join-Path $scriptsDir "ft.cmd") -Value "@echo off`r`nset ""PYTHONPATH=$ftPy;%PYTHONPATH%""`r`n""$venvPython"" -m freetoken.cli %*`r`n"
        Set-Content -Path (Join-Path $scriptsDir "ft.ps1") -Value "`$env:PYTHONPATH = ""$ftPy;"" + `$env:PYTHONPATH`r`n& ""$venvPython"" -m freetoken.cli `$args`r`n"
    }
    Set-Content -Path (Join-Path $RootDir "ft.cmd") -Value "@echo off`r`nset ""PYTHONPATH=$ftPy;%PYTHONPATH%""`r`n""$venvPython"" -m freetoken.cli %*`r`n"
    Set-Content -Path (Join-Path $RootDir "ft.ps1") -Value "`$env:PYTHONPATH = ""$ftPy;"" + `$env:PYTHONPATH`r`n& ""$venvPython"" -m freetoken.cli `$args`r`n"
    Write-Host "  FreeToken CLI (ft) configured and available." -ForegroundColor Green
}

# Configure TrustGraph-main Python SDK & CLI (tg-*)
$tgScript = Join-Path $RootDir "scripts\build_trustgraph.py"
$tgDir = Join-Path $RootDir "TrustGraph-main"
if ((Test-Path $tgScript) -and (Test-Path $tgDir)) {
    Write-Host "  Building & installing TrustGraph-main Python SDK & CLI..." -ForegroundColor Yellow
    & $venvPython $tgScript --python $venvPython --no-docker
    Write-Host "  TrustGraph CLI/SDK configured and verified." -ForegroundColor Green
}

# Register monorepo .pth file in site-packages for IDE language servers (Pyright/Pylance)
$sitePackages = Join-Path $RootDir ".venv\Lib\site-packages"
if (Test-Path $sitePackages) {
    $pthLines = @(
        "$RootDir\packages\vidur\src",
        "$RootDir\packages\datac\src",
        "$RootDir\packages\datas\src",
        "$RootDir\packages\orchestrator\src",
        "$RootDir\FreeToken-main\python",
        "$RootDir\TrustGraph-main\trustgraph-base",
        "$RootDir\TrustGraph-main\trustgraph-cli"
    )
    Set-Content -Path (Join-Path $sitePackages "ai_middleware_monorepo.pth") -Value ($pthLines -join "`r`n")
    Write-Host "  Registered monorepo paths in site-packages (.pth)." -ForegroundColor Green
}

# Install Desktop UI dependencies (skip build if pre-built UI is present)
$desktopDist = Join-Path $RootDir "packages\desktop-ui\dist"
$electronDist = Join-Path $RootDir "dist-electron"
if ((Test-Path $desktopDist) -or (Test-Path $electronDist)) {
    Write-Host "  Pre-built Desktop UI distribution verified." -ForegroundColor Green
} else {
    $desktopDir = Join-Path $RootDir "packages\desktop-ui"
    if ((Test-Path $desktopDir) -and (Test-Path "$desktopDir\package.json")) {
        Write-Host "  Installing UI package dependencies..." -ForegroundColor Yellow
        Push-Location $desktopDir
        & npm install --silent
        & npm run build --silent
        Pop-Location
        Write-Host "  Desktop UI built successfully." -ForegroundColor Green
    }
}

# 5. Initialize ai_middleware_key & 15-day Trial
Write-Host "[5/6] Provisioning ai_middleware_key & 15-day Trial Guard..." -ForegroundColor Yellow
& $venvPython -m aimiddleware keygen --type master --save
& $venvPython -c "import sys; sys.path.insert(0, 'packages/vidur/src'); from vidur.licensing import trial_license_manager; print('Trial initialized:', trial_license_manager.get_license_status().get('message'))"

# 6. Install CLI onto User PATH & Create Windows Desktop Shortcut
Write-Host "[6/6] Installing aimiddleware CLI (bundle=$Bundle) & Creating Desktop Shortcut..." -ForegroundColor Yellow
& $venvPython "$RootDir\setup_installer.py" --cli-only --bundle $Bundle
try {
    $desktopPath = [System.Environment]::GetFolderPath([System.Environment+SpecialFolder]::Desktop)
    $shortcutPath = Join-Path $desktopPath "AI Middleware Studio.lnk"
    
    $wscriptShell = New-Object -ComObject WScript.Shell
    $shortcut = $wscriptShell.CreateShortcut($shortcutPath)
    $shortcut.TargetPath = $venvPython
    $shortcut.Arguments = "`"$RootDir\start_aimiddleware.py`" --full"
    $shortcut.WorkingDirectory = $RootDir
    $shortcut.Description = "Launch AI Middleware Studio and Microservices Stack"
    $shortcut.Save()
    Write-Host "  Created Desktop Shortcut: $shortcutPath" -ForegroundColor Green
} catch {
    Write-Host "  [Notice] Could not create desktop shortcut automatically. You can launch via: python start_aimiddleware.py --full" -ForegroundColor Gray
}

Write-Host "`n=======================================================" -ForegroundColor Cyan
Write-Host "  INSTALLATION COMPLETE!" -ForegroundColor Green
Write-Host "=======================================================" -ForegroundColor Cyan
Write-Host "  To launch the entire stack: " -ForegroundColor White
Write-Host "    python start_aimiddleware.py --full" -ForegroundColor Cyan
Write-Host "  To start the CLI: " -ForegroundColor White
Write-Host "    aimiddleware status" -ForegroundColor Cyan
Write-Host "  To launch FreeToken MoE co-execution directly: " -ForegroundColor White
Write-Host "    ft serve --model <model> --port 1919" -ForegroundColor Cyan
Write-Host "    aimiddleware ft --help" -ForegroundColor Cyan
Write-Host "  To view/generate keys: " -ForegroundColor White
Write-Host "    aimiddleware keygen --help" -ForegroundColor Cyan
Write-Host "=======================================================`n"
