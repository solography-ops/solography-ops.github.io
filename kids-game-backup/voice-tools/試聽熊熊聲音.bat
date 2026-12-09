@echo off
chcp 65001 >nul
set PYTHONIOENCODING=utf-8
cd /d "%~dp0"
set PY=python
where py >nul 2>nul && set PY=py
%PY% --version >nul 2>nul || (echo 找不到 Python。 & pause & exit /b)
%PY% -m pip install --user --quiet --upgrade edge-tts
%PY% make_bear_voice.py --sample
start "" sample
pause
