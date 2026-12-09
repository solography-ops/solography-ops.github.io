@echo off
chcp 65001 >nul
set PYTHONIOENCODING=utf-8
cd /d "%~dp0"
set PY=python
where py >nul 2>nul && set PY=py
%PY% --version >nul 2>nul || (echo 找不到 Python。請先到 https://www.python.org/downloads/ 安裝，安裝時勾選 Add python.exe to PATH。 & pause & exit /b)
echo 正在安裝 edge-tts...
%PY% -m pip install --user --quiet --upgrade edge-tts
echo 開始產生熊熊遊戲的 682 句語音（大約 3～6 分鐘）...
%PY% make_bear_voice.py
echo.
echo 做好以後，跟 Claude 說「做好了」就可以了。
pause
