@echo off
setlocal
cd /d "%~dp0"
if exist "node-v22.22.0-win-x64\node.exe" set "PATH=%CD%\node-v22.22.0-win-x64;%PATH%"
if not exist "node_modules\.bin\next.cmd" (
  call npm.cmd ci
  if errorlevel 1 exit /b 1
)
if "%~1"=="" (
  call npm.cmd run dev
) else (
  call npm.cmd run %*
)
