from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.user_bonus_penalty import UserBonusPenaltyCreate, UserBonusPenaltyOut
from ..services.bonus_penalty_service import BonusPenaltyService

router = APIRouter(prefix="/bonus-penalty", tags=["Bonus/Penalty"])


@router.get("/", response_model=list[UserBonusPenaltyOut])
async def list_bp(db: AsyncSession = Depends(get_session)):
    return await BonusPenaltyService.get_all(db)

@router.post("/", response_model=UserBonusPenaltyOut, status_code=status.HTTP_201_CREATED)
async def create_bp(payload: UserBonusPenaltyCreate, db: AsyncSession = Depends(get_session)):
    return await BonusPenaltyService.create(db, payload)

@router.delete("/{id}")
async def delete_bp(id: int, db: AsyncSession = Depends(get_session)):
    ok = await BonusPenaltyService.delete(db, id)
    if not ok:
        raise HTTPException(404, "Not found")
    return {"message": "deleted"}
