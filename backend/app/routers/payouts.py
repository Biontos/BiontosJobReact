from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.payouts import PayoutCreate, PayoutUpdate, PayoutOut
from ..services.payouts_service import PayoutService

router = APIRouter(prefix="/payouts", tags=["Payouts"])


@router.get("/", response_model=list[PayoutOut])
async def list_payouts(db: AsyncSession = Depends(get_session)):
    return await PayoutService.get_all(db)

@router.get("/{id}", response_model=PayoutOut)
async def get_payout(id: int, db: AsyncSession = Depends(get_session)):
    p = await PayoutService.get_by_id(db, id)
    if not p:
        raise HTTPException(404, "Payout not found")
    return p

@router.post("/", response_model=PayoutOut, status_code=status.HTTP_201_CREATED)
async def create_payout(payload: PayoutCreate, db: AsyncSession = Depends(get_session)):
    return await PayoutService.create(db, payload)

@router.patch("/{id}", response_model=PayoutOut)
async def update_payout(id: int, payload: PayoutUpdate, db: AsyncSession = Depends(get_session)):
    obj = await PayoutService.update(db, id, payload)
    if not obj:
        raise HTTPException(404, "Payout not found")
    return obj

@router.delete("/{id}")
async def delete_payout(id: int, db: AsyncSession = Depends(get_session)):
    ok = await PayoutService.delete(db, id)
    if not ok:
        raise HTTPException(404, "Payout not found")
    return {"message": "deleted"}
