@echo off
setlocal
pushd frontend
if not exist "node_modules" (
  echo node_modules not found. Run setup_windows.bat first.
  pause
  exit /b 1
)
npm run dev
popd