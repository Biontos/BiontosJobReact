from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..models.shift_activity_log import ShiftActivityLog

class ShiftActivityLogService:
    @staticmethod
    async def get_all(db: AsyncSession):
        res = await db.execute(select(ShiftActivityLog))
        return res.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, id: int):
        res = await db.execute(select(ShiftActivityLog).where(ShiftActivityLog.id == id))
        return res.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, data):
        obj = ShiftActivityLog(**data.dict())
        db.add(obj)
        await db.commit()
        await db.refresh(obj)
        return obj
