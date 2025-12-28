# BiontosJob (fullstack)

## Быстрый старт (Windows)

1) Распакуй проект в папку без кириллицы/пробелов, например `C:\BiontosJob`
2) Открой CMD в корне проекта и выполни:
   - `setup_windows.bat`
3) Подними базу:
   - `docker compose up -d`
   - (если Docker не хочешь) см. раздел "Импорт SQL вручную"
4) Запусти backend:
   - `run_backend.bat`
5) Запусти frontend:
   - `run_frontend.bat`
6) Открой:
   - Frontend: http://127.0.0.1:5173
   - Backend: http://127.0.0.1:8000/docs

## PowerShell ошибка "нет цифровой подписи"
Запускай так (одноразово, безопасно):
`powershell -ExecutionPolicy Bypass -File .\run_backend.ps1`

Или разреши локальные скрипты:
`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## Импорт SQL вручную (если без Docker)
1) Создай базу:
`createdb -U postgres biontosjob`
2) Импорт:
`psql -U postgres -d biontosjob -f biontosjob.sql`

## API
Все эндпоинты бэка доступны под префиксом `/api`, например:
- `/api/users`
- `/api/bookings`
Проверка живости: `/health`

## Как посмотреть фронт без «глубокой» настройки
- Автохостинга нет: репозиторий не разворачивается сам, поэтому чтобы увидеть интерфейс, его нужно поднять локально или на своем сервере.
- Быстрый способ (Linux/macOS с Docker):
  1. `docker compose up -d` — поднимет Postgres.
  2. `cd backend && poetry install && poetry run uvicorn app.main:app --reload --host 0.0.0.0 --port 8000` — стартует API.
  3. `cd ../frontend && npm install && npm run dev -- --host` — запустит фронт на `http://127.0.0.1:5173`.
- Если нужен билд без dev-сервера: `npm run build && npm run preview -- --host` в `frontend/` покажет готовый результат.
- Чтобы фронт бил обращался к бэкенду в другой сети/домене, установи переменную окружения `VITE_API_BASE_URL` перед запуском `npm run dev/preview`.
