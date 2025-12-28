from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# routers (relative imports внутри пакета app)
from .routers.auth import router as auth_router
from .routers.users import router as users_router
from .routers.processes import router as processes_router
from .routers.shifts import router as shifts_router
from .routers.bookings import router as bookings_router
from .routers.pick_categories import router as pick_categories_router
from .routers.picks import router as picks_router
from .routers.hourly_rates import router as hourly_rates_router
from .routers.payouts import router as payouts_router
from .routers.detailed_payments import router as detailed_payments_router
from .routers.bonus_penalty import router as bonus_penalty_router
from .routers.attendance_log import router as attendance_log_router
from .routers.shift_activity_log import router as shift_activity_log_router


app = FastAPI(title="GPTGENIY API")

allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"]

# CORS: allow local frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health():
    return {"status": "ok"}

API_PREFIX = "/api"

# include routers under /api
app.include_router(auth_router, prefix=API_PREFIX)
app.include_router(users_router, prefix=API_PREFIX)
app.include_router(processes_router, prefix=API_PREFIX)
app.include_router(shifts_router, prefix=API_PREFIX)
app.include_router(bookings_router, prefix=API_PREFIX)
app.include_router(pick_categories_router, prefix=API_PREFIX)
app.include_router(picks_router, prefix=API_PREFIX)
app.include_router(hourly_rates_router, prefix=API_PREFIX)
app.include_router(payouts_router, prefix=API_PREFIX)
app.include_router(detailed_payments_router, prefix=API_PREFIX)
app.include_router(bonus_penalty_router, prefix=API_PREFIX)
app.include_router(attendance_log_router, prefix=API_PREFIX)
app.include_router(shift_activity_log_router, prefix=API_PREFIX)
