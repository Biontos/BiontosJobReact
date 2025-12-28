# Run with:
#   powershell -ExecutionPolicy Bypass -File .\run_backend.ps1
if (!(Test-Path ".\.venv\Scripts\Activate.ps1")) {
  Write-Host "Venv not found. Run setup_windows.bat first." -ForegroundColor Red
  exit 1
}
. .\.venv\Scripts\Activate.ps1
python -m uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
