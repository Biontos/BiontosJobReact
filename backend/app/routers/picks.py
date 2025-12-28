from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.picks import PickCreate, PickUpdate, PickOut
from ..services.picks_service import PickService

router = APIRouter(prefix="/picks", tags=["Picks"])


@router.get("/", response_model=list[PickOut])
async def list_picks(db: AsyncSession = Depends(get_session)):
    return await PickService.get_all(db)

@router.get("/{id}", response_model=PickOut)
async def get_pick(id: int, db: AsyncSession = Depends(get_session)):
    p = await PickService.get_by_id(db, id)
    if not p:
        raise HTTPException(404, "Pick not found")
    return p

@router.post("/", response_model=PickOut, status_code=status.HTTP_201_CREATED)
async def create_pick(payload: PickCreate, db: AsyncSession = Depends(get_session)):
    return await PickService.create(db, payload)

@router.patch("/{id}", response_model=PickOut)
async def update_pick(id: int, payload: PickUpdate, db: AsyncSession = Depends(get_session)):
    obj = await PickService.update(db, id, payload)
    if not obj:
        raise HTTPException(404, "Pick not found")
    return obj

@router.delete("/{id}")
async def delete_pick(id: int, db: AsyncSession = Depends(get_session)):
    ok = await PickService.delete(db, id)
    if not ok:
        raise HTTPException(404, "Pick not found")
    return {"message": "deleted"}
