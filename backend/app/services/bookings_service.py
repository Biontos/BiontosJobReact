from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..models.bookings import Booking

class BookingService:
    @staticmethod
    async def get_all(db: AsyncSession):
        res = await db.execute(select(Booking))
        return res.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, booking_id: int):
        res = await db.execute(select(Booking).where(Booking.id == booking_id))
        return res.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, data):
        obj = Booking(**data.dict())
        db.add(obj)
        await db.commit()
        await db.refresh(obj)
        return obj

    @staticmethod
    async def update(db: AsyncSession, booking_id: int, data):
        res = await db.execute(select(Booking).where(Booking.id == booking_id))
        obj = res.scalar_one_or_none()
        if not obj:
            return None
        for k, v in data.dict(exclude_unset=True).items():
            setattr(obj, k, v)
        await db.commit()
        await db.refresh(obj)
        return obj

    @staticmethod
    async def delete(db: AsyncSession, booking_id: int):
        res = await db.execute(select(Booking).where(Booking.id == booking_id))
        obj = res.scalar_one_or_none()
        if not obj:
            return None
        await db.delete(obj)
        await db.commit()
        return True
