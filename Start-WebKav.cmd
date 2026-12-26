@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 24.13 or newer in the 24.x line. See Start-Here.txt. & pause & exit /b 1)
if not exist "node_modules\.bin\tsx.cmd" (echo Run npm ci --ignore-scripts in this folder first. See Start-Here.txt. & pause & exit /b 1)
call npm.cmd run build:site
if errorlevel 1 (pause & exit /b 1)
if /i "%~1"=="--no-open" (
  node scripts\serve-reader.mjs --no-open
) else (
  node scripts\serve-reader.mjs --open
)
if errorlevel 1 (pause & exit /b 1)
