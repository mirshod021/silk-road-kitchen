@echo off
setlocal
pushd "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 goto missing
where npm.cmd >nul 2>nul
if errorlevel 1 goto missing
if exist "node_modules\.bin\expo.cmd" goto launch
echo Installing dependencies from package-lock.json ...
call npm.cmd ci
if errorlevel 1 goto failed
:launch
echo Starting Silk Road Kitchen in your browser ...
call npx.cmd expo start --web --localhost
if errorlevel 1 goto failed
popd
exit /b 0
:missing
echo Install Node.js LTS with npm, then reopen this file.
goto stop
:failed
echo Check the message above and read RUN.md for manual startup.
:stop
popd
pause
exit /b 1
