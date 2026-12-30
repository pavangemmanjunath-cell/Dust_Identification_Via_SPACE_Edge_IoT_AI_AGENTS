@echo off
REM Run the DustOrbit AI backend test suite.
cd /d "%~dp0backend"
python -m pytest -q
pause
