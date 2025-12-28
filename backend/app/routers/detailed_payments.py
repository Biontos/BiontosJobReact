from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.detailed_payments import DetailedPaymentCreate, DetailedPaymentUpdate, DetailedPaymentOut
from ..services.detailed_payments_service import DetailedPaymentsService

router = APIRouter(prefix="/detailed-payments", tags=["Detailed Payments"])


@router.get("/", response_model=list[DetailedPaymentOut])
async def list_payments(db: AsyncSession = Depends(get_session)):
    return await DetailedPaymentsService.get_all(db)

@router.get("/{id}", response_model=DetailedPaymentOut)
async def get_payment(id: int, db: AsyncSession = Depends(get_session)):
    p = await DetailedPaymentsService.get_by_id(db, id)
    if not p:
        raise HTTPException(404, "Payment not found")
    return p

@router.post("/", response_model=DetailedPaymentOut, status_code=status.HTTP_201_CREATED)
async def create_payment(payload: DetailedPaymentCreate, db: AsyncSession = Depends(get_session)):
    return await DetailedPaymentsService.create(db, payload)

@router.patch("/{id}", response_model=DetailedPaymentOut)
async def update_payment(id: int, payload: DetailedPaymentUpdate, db: AsyncSession = Depends(get_session)):
    obj = await DetailedPaymentsService.update(db, id, payload)
    if not obj:
        raise HTTPException(404, "Payment not found")
    return obj

@router.delete("/{id}")
async def delete_payment(id: int, db: AsyncSession = Depends(get_session)):
    ok = await DetailedPaymentsService.delete(db, id)
    if not ok:
        raise HTTPException(404, "Payment not found")
    return {"message": "deleted"}
