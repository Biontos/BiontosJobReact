from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.bookings import BookingCreate, BookingUpdate, BookingOut
from ..services.bookings_service import BookingService

router = APIRouter(prefix="/bookings", tags=["Bookings"])


@router.get("/", response_model=list[BookingOut])
async def list_bookings(db: AsyncSession = Depends(get_session)):
    return await BookingService.get_all(db)

@router.get("/{booking_id}", response_model=BookingOut)
async def get_booking(booking_id: int, db: AsyncSession = Depends(get_session)):
    b = await BookingService.get_by_id(db, booking_id)
    if not b:
        raise HTTPException(status_code=404, detail="Booking not found")
    return b

@router.post("/", response_model=BookingOut, status_code=status.HTTP_201_CREATED)
async def create_booking(payload: BookingCreate, db: AsyncSession = Depends(get_session)):
    return await BookingService.create(db, payload)

@router.patch("/{booking_id}", response_model=BookingOut)
async def update_booking(booking_id: int, payload: BookingUpdate, db: AsyncSession = Depends(get_session)):
    b = await BookingService.update(db, booking_id, payload)
    if not b:
        raise HTTPException(status_code=404, detail="Booking not found")
    return b

@router.delete("/{booking_id}")
async def delete_booking(booking_id: int, db: AsyncSession = Depends(get_session)):
    ok = await BookingService.delete(db, booking_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Booking not found")
    return {"message": "deleted"}
