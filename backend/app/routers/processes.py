from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.processes import ProcessCreate, ProcessUpdate, ProcessOut
from ..services.processes_service import ProcessService


router = APIRouter(prefix="/processes", tags=["Processes"])

@router.get("/", response_model=list[ProcessOut])
async def get_all(db: AsyncSession = Depends(get_session)):
    return await ProcessService.get_all(db)

@router.get("/{id}", response_model=ProcessOut)
async def get_one(id: int, db: AsyncSession = Depends(get_session)):
    obj = await ProcessService.get_by_id(db, id)
    if not obj:
        raise HTTPException(404, "Not found")
    return obj

@router.post("/", response_model=ProcessOut)
async def create(data: ProcessCreate, db: AsyncSession = Depends(get_session)):
    return await ProcessService.create(db, data)

@router.patch("/{id}", response_model=ProcessOut)
async def update(id: int, data: ProcessUpdate, db: AsyncSession = Depends(get_session)):
    obj = await ProcessService.update(db, id, data)
    if not obj:
        raise HTTPException(404, "Not found")
    return obj

@router.delete("/{id}")
async def delete(id: int, db: AsyncSession = Depends(get_session)):
    result = await ProcessService.delete(db, id)
    if not result:
        raise HTTPException(404, "Not found")
    return {"message": "Deleted"}
