from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.hourly_rates import HourlyRateCreate, HourlyRateUpdate, HourlyRateOut
from ..services.hourly_rates_service import HourlyRateService

router = APIRouter(prefix="/hourly-rates", tags=["Hourly Rates"])


@router.get("/", response_model=list[HourlyRateOut])
async def list_rates(db: AsyncSession = Depends(get_session)):
    return await HourlyRateService.get_all(db)

@router.get("/{id}", response_model=HourlyRateOut)
async def get_rate(id: int, db: AsyncSession = Depends(get_session)):
    r = await HourlyRateService.get_by_id(db, id)
    if not r:
        raise HTTPException(404, "Rate not found")
    return r

@router.post("/", response_model=HourlyRateOut, status_code=status.HTTP_201_CREATED)
async def create_rate(payload: HourlyRateCreate, db: AsyncSession = Depends(get_session)):
    return await HourlyRateService.create(db, payload)

@router.patch("/{id}", response_model=HourlyRateOut)
async def update_rate(id: int, payload: HourlyRateUpdate, db: AsyncSession = Depends(get_session)):
    obj = await HourlyRateService.update(db, id, payload)
    if not obj:
        raise HTTPException(404, "Rate not found")
    return obj

@router.delete("/{id}")
async def delete_rate(id: int, db: AsyncSession = Depends(get_session)):
    ok = await HourlyRateService.delete(db, id)
    if not ok:
        raise HTTPException(404, "Rate not found")
    return {"message": "deleted"}
