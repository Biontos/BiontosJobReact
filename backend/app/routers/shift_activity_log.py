from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_session
from app.schemas.shift_activity_log import ShiftActivityCreate, ShiftActivityOut
from app.services.shift_activity_log_service import ShiftActivityLogService


router = APIRouter(prefix="/shift-activity", tags=["ShiftActivity"])

@router.get("/", response_model=list[ShiftActivityOut])
async def list_logs(db: AsyncSession = Depends(get_session)):
    return await ShiftActivityLogService.get_all(db)

@router.post("/", response_model=ShiftActivityOut, status_code=status.HTTP_201_CREATED)
async def create_log(payload: ShiftActivityCreate, db: AsyncSession = Depends(get_session)):
    return await ShiftActivityLogService.create(db, payload)
