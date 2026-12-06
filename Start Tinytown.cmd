@echo off
title Tinytown
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get it from https://nodejs.org and try again.
  pause
  exit /b 1
)
echo Starting Tinytown... Keep this window open while you play. Close it to stop.
start "" http://127.0.0.1:8796
node server.js
pause
