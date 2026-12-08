@echo off
cd /d "%~dp0"
if exist dist\index.html goto preview
call npm ci
if errorlevel 1 goto failed
call npm run build
if errorlevel 1 goto failed
:preview
echo.
echo Open http://127.0.0.1:4173/ in your browser.
echo Keep this window open while viewing. Press Ctrl+C to stop.
echo.
node scripts\serve.mjs
goto end
:failed
echo Setup failed. Confirm Node.js 22 or later and an internet connection are available.
pause
:end
