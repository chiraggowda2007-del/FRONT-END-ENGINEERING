@echo off
title SJBIT Day 1 - Launch Workspace
echo =====================================================================
echo  STARTING SJBIT DAY 1 STUDENT APPLICATION
echo  Modern Frontend Foundations (Web Architecture & TypeScript)
echo =====================================================================
echo Opening browser at http://localhost:5171/ ...
start http://localhost:5171/
call npm.cmd run dev
pause
