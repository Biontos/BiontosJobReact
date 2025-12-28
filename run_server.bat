@echo off
REM Запуск backend (Windows). Положи файл в корень проекта (GPTGENIY)

REM 1) активируем виртуальное окружение
if exist ".venv\Scripts\activate.bat" (
    call ".venv\Scripts\activate.bat"
) else (
    echo Cannot find .venv\Scripts\activate.bat — убедись, что виртуальное окружение называется .venv
    pause
    exit /b 1
)

REM 2) запускаем uvicorn модулем (правильный импорт пакета)
python -m uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000

pause