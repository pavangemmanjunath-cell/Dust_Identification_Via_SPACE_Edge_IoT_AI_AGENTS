@echo off
REM DustOrbit AI sample Edge-IoT device: posts SYNTHETIC readings to the running backend every 5 s.
cd /d "%~dp0"
title DustOrbit AI sample edge device
python edge\edge_agent.py %*
pause
