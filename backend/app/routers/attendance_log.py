from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.attendance_log import AttendanceCreate, AttendanceUpdate, AttendanceOut
from ..services.attendance_log_service import AttendanceLogService

router = APIRouter(prefix="/attendance", tags=["Attendance"])

@router.get("/", response_model=list[AttendanceOut])
async def list_attendance(db: AsyncSession = Depends(get_session)):
    return await AttendanceLogService.get_all(db)

@router.get("/{id}", response_model=AttendanceOut)
async def get_att(id: int, db: AsyncSession = Depends(get_session)):
    a = await AttendanceLogService.get_by_id(db, id)
    if not a:
        raise HTTPException(404, "Not found")
    return a

@router.post("/", response_model=AttendanceOut, status_code=status.HTTP_201_CREATED)
async def create_att(payload: AttendanceCreate, db: AsyncSession = Depends(get_session)):
    return await AttendanceLogService.create(db, payload)

@router.patch("/{id}", response_model=AttendanceOut)
async def update_att(id: int, payload: AttendanceUpdate, db: AsyncSession = Depends(get_session)):
    obj = await AttendanceLogService.update(db, id, payload)
    if not obj:
        raise HTTPException(404, "Not found")
    return obj

@router.delete("/{id}")
async def delete_att(id: int, db: AsyncSession = Depends(get_session)):
    ok = await AttendanceLogService.delete(db, id)
    if not ok:
        raise HTTPException(404, "Not found")
    return {"message": "deleted"}
