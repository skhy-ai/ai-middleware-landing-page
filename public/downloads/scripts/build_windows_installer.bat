@echo off
echo =======================================================
echo   BUILDING AI MIDDLEWARE WINDOWS STANDALONE INSTALLER
echo =======================================================

cd /d "%~dp0\.."

echo [1/3] Verifying and building desktop frontend...
cd packages\desktop-ui
call npm install
call npm run build

echo [2/3] Bundling Electron Standalone NSIS Executable...
call npm run dist:win

echo [3/3] Build Finished!
echo Installer generated in: packages\desktop-ui\dist-electron\
dir dist-electron\*.exe 2>nul

echo =======================================================
pause
