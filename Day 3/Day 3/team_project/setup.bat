@echo off
title SJBIT Day 3 - Team Project Setup & Launch
echo [1/3] Checking Node.js...
node -v
if not exist node_modules (
    echo [2/3] Installing dependencies...
    call npm.cmd install --no-audit --no-fund
) else (
    echo [2/3] node_modules verified.
)
echo [3/3] Starting Day 3 Team Project...
node ./node_modules/vite/bin/vite.js --open
pause
