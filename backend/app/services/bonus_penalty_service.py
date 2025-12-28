from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..models.user_bonus_penalty import UserBonusPenalty

class BonusPenaltyService:
    @staticmethod
    async def get_all(db: AsyncSession):
        res = await db.execute(select(UserBonusPenalty))
        return res.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, id: int):
        res = await db.execute(select(UserBonusPenalty).where(UserBonusPenalty.id == id))
        return res.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, data):
        obj = UserBonusPenalty(**data.dict())
        db.add(obj)
        await db.commit()
        await db.refresh(obj)
        return obj

    @staticmethod
    async def delete(db: AsyncSession, id: int):
        res = await db.execute(select(UserBonusPenalty).where(UserBonusPenalty.id == id))
        obj = res.scalar_one_or_none()
        if not obj:
            return None
        await db.delete(obj)
        await db.commit()
        return True
