@echo off

cd /d %~dp0

set PYTHONPATH=backend
set DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/biontosjob

.venv\Scripts\python.exe -m uvicorn app.main:app --reload
