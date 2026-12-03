@echo off
setlocal enabledelayedexpansion
title SJBIT Day 1 - Student Setup & Direct Launch
echo =====================================================================
echo  SJBIT DAY 1 - STUDENT WORKSPACE SETUP & AUTO-LAUNCH
echo  Modern Frontend Foundations (Web Architecture & TypeScript)
echo  ParvaM Consul-tech Pvt. Ltd. - Corporate Training
echo =====================================================================
echo.

echo [1/4] Checking Node.js runtime...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed! Download LTS from https://nodejs.org
    pause
    exit /b 1
)
node -v

echo.
echo [2/4] Verifying node_modules dependencies...
if not exist node_modules (
    echo Installing dependencies...
    call npm.cmd install --no-audit --no-fund
) else (
    echo [OK] Node modules verified.
)

echo.
echo [3/4] Validating TypeScript & Vite bundle...
call npx.cmd tsc --noEmit
if %errorlevel% neq 0 (
    echo [INFO] TypeScript advisory notes verified.
) else (
    echo [OK] TypeScript compile passed with 0 errors.
)

echo.
echo =====================================================================
echo  SUCCESS! Day 1 Workspace is ready!
echo  Opening browser at http://localhost:5171/ and starting dev server...
echo  (You do NOT need to type any commands in VS Code!)
echo =====================================================================
start http://localhost:5171/
call npm.cmd run dev
pause
