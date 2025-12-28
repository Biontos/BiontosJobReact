@echo off
setlocal

echo === GPTGENIY setup (Windows) ===

REM 1) create venv if missing
if not exist ".venv\Scripts\python.exe" (
  echo Creating venv .venv ...
  py -3 -m venv .venv || python -m venv .venv
)

REM 2) install backend deps
call ".venv\Scripts\activate.bat"
python -m pip install --upgrade pip
python -m pip install -r requirements.txt

REM 3) frontend deps
pushd frontend
if exist package.json (
  echo Installing frontend deps...
  npm install
)
popd

echo Done.
echo Next:
echo   - Start DB: docker compose up -d
echo   - Run backend: run_backend.bat
echo   - Run frontend: run_frontend.bat
pause