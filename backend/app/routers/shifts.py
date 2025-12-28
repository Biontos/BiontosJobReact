from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.shifts import ShiftCreate, ShiftUpdate, ShiftOut
from ..services.shifts_service import ShiftService

router = APIRouter(prefix="/shifts", tags=["Shifts"])


@router.get("/", response_model=list[ShiftOut])
async def get_shifts(db: AsyncSession = Depends(get_session)):
    return await ShiftService.get_all(db)

@router.get("/{shift_id}", response_model=ShiftOut)
async def get_shift(shift_id: int, db: AsyncSession = Depends(get_session)):
    shift = await ShiftService.get_by_id(db, shift_id)
    if not shift:
        raise HTTPException(404, "Shift not found")
    return shift

@router.post("/", response_model=ShiftOut)
async def create_shift(data: ShiftCreate, db: AsyncSession = Depends(get_session)):
    return await ShiftService.create(db, data)

@router.patch("/{shift_id}", response_model=ShiftOut)
async def update_shift(shift_id: int, data: ShiftUpdate, db: AsyncSession = Depends(get_session)):
    shift = await ShiftService.update(db, shift_id, data)
    if not shift:
        raise HTTPException(404, "Shift not found")
    return shift

@router.delete("/{shift_id}")
async def delete_shift(shift_id: int, db: AsyncSession = Depends(get_session)):
    result = await ShiftService.delete(db, shift_id)
    if not result:
        raise HTTPException(404, "Shift not found")
    return {"message": "Deleted"}
