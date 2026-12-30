@echo off
REM ============================================================================
REM  DustOrbit AI - start backend (FastAPI, port 8000) and frontend (Vite, port 5173)
REM  AI-generated research prototype. Simulation only, not measurement.
REM ============================================================================
setlocal
cd /d "%~dp0"
title DustOrbit AI launcher

where python >nul 2>nul || (echo [ERROR] Python 3.11+ was not found on PATH. & pause & exit /b 1)
where npm >nul 2>nul || (echo [ERROR] Node.js 20.19+ / npm was not found on PATH. & pause & exit /b 1)

python -c "import fastapi, uvicorn, pennylane, numpy, httpx" >nul 2>nul
if errorlevel 1 (
  echo Installing backend dependencies...
  python -m pip install -r backend\requirements.txt || (echo [ERROR] pip install failed. & pause & exit /b 1)
)
if not exist "frontend\node_modules" (
  echo Installing frontend dependencies...
  pushd frontend & call npm install & popd
)

echo Starting backend window  : http://localhost:8000  (API docs: /docs)
start "DustOrbit AI backend (port 8000)" "%~dp0start_backend.bat"
echo Starting frontend window : http://localhost:5173
start "DustOrbit AI frontend (port 5173)" "%~dp0start_frontend.bat"

echo Waiting for the backend to answer...
powershell -NoProfile -Command "for($i=0;$i -lt 90;$i++){try{Invoke-RestMethod http://localhost:8000/api/health -TimeoutSec 2 | Out-Null; exit 0}catch{Start-Sleep 1}}; exit 1"
if errorlevel 1 echo [WARN] Backend did not answer within 90 s. Check the backend window.
powershell -NoProfile -Command "for($i=0;$i -lt 60;$i++){try{Invoke-WebRequest http://localhost:5173 -UseBasicParsing -TimeoutSec 2 | Out-Null; exit 0}catch{Start-Sleep 1}}; exit 1"
if errorlevel 1 echo [WARN] Frontend did not answer within 60 s. Check the frontend window.

start "" "http://localhost:5173/#/site"
echo.
echo DustOrbit AI is running. Close the two server windows to stop it.
echo Pages: Site simulation, Three-scenario view, Edge IoT, Street agents ^& quantum,
echo        Space monitoring, Research results, About ^& disclaimer.
endlocal
