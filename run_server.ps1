Write-Host ">>> Activating virtual environment..." -ForegroundColor Cyan

$venvPath = ".\.venv\Scripts\Activate.ps1"

if (Test-Path $venvPath) {
    Write-Host ">>> VENV found!" -ForegroundColor Green
    & $venvPath
} else {
    Write-Host "ERROR: Virtual environment not found. Expected: .\.venv" -ForegroundColor Red
    exit
}

Write-Host ">>> Starting FastAPI server..." -ForegroundColor Cyan

uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
