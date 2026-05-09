@echo off
setlocal

set "ROOT=%~dp0"
if "%ROOT:~-1%"=="\" set "ROOT=%ROOT:~0,-1%"

where uv >nul 2>nul
if errorlevel 1 (
  echo uv was not found in the current shell environment.
  echo Install uv or open the shell where uv works, then run start-dev.bat again.
  exit /b 1
)

echo ==> Syncing backend dependencies with uv
pushd "%ROOT%"
call uv sync --locked
if errorlevel 1 (
  popd
  exit /b 1
)
popd

if not exist "%ROOT%\frontend\dist\index.html" (
  echo ==> Building frontend (first time)
  pushd "%ROOT%\frontend"
  call npm install
  call npm run build
  if errorlevel 1 (
    popd
    exit /b 1
  )
  popd
)

echo ==> Starting backend (serving frontend from dist)
start "Paper PPT Agent Backend" cmd /k "cd /d ""%ROOT%"" && set PYTHONUNBUFFERED=1 && uv run python -m uvicorn backend.app:app --host 127.0.0.1 --port 8000 --reload --reload-dir backend --reload-include=*.py"

echo.
echo Paper PPT Agent is starting, please wait...

timeout /t 5 /nobreak >nul
start http://127.0.0.1:8000

endlocal
