from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..models.shifts import Shift

class ShiftService:

    @staticmethod
    async def get_all(db: AsyncSession):
        result = await db.execute(select(Shift))
        return result.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, shift_id: int):
        result = await db.execute(select(Shift).where(Shift.id == shift_id))
        return result.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, data):
        shift = Shift(**data.dict())
        db.add(shift)
        await db.commit()
        await db.refresh(shift)
        return shift

    @staticmethod
    async def update(db: AsyncSession, shift_id: int, data):
        result = await db.execute(select(Shift).where(Shift.id == shift_id))
        shift = result.scalar_one_or_none()
        if not shift:
            return None

        for k, v in data.dict(exclude_unset=True).items():
            setattr(shift, k, v)

        await db.commit()
        await db.refresh(shift)
        return shift

    @staticmethod
    async def delete(db: AsyncSession, shift_id: int):
        result = await db.execute(select(Shift).where(Shift.id == shift_id))
        shift = result.scalar_one_or_none()
        if not shift:
            return None

        await db.delete(shift)
        await db.commit()
        return True
