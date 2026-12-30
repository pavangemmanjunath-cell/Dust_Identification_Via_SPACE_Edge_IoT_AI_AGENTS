@echo off
REM DustOrbit AI frontend: Vite dev server on http://localhost:5173 (proxies /api to port 8000)
cd /d "%~dp0frontend"
title DustOrbit AI frontend (port 5173)
if not exist node_modules call npm install
call npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
pause
