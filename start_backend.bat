@echo off
REM DustOrbit AI backend: FastAPI + Uvicorn on http://localhost:8000
REM It also serves the prebuilt web app from frontend\dist at the same address.
cd /d "%~dp0backend"
title DustOrbit AI backend (port 8000)
python -m uvicorn dustorbit.main:app --host 127.0.0.1 --port 8000
pause
