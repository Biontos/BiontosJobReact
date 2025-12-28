from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..models.pick_categories import PickCategory

class PickCategoryService:
    @staticmethod
    async def get_all(db: AsyncSession):
        res = await db.execute(select(PickCategory))
        return res.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, id: int):
        res = await db.execute(select(PickCategory).where(PickCategory.id == id))
        return res.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, data):
        obj = PickCategory(**data.dict())
        db.add(obj)
        await db.commit()
        await db.refresh(obj)
        return obj

    @staticmethod
    async def update(db: AsyncSession, id: int, data):
        res = await db.execute(select(PickCategory).where(PickCategory.id == id))
        obj = res.scalar_one_or_none()
        if not obj:
            return None
        for k, v in data.dict(exclude_unset=True).items():
            setattr(obj, k, v)
        await db.commit()
        await db.refresh(obj)
        return obj

    @staticmethod
    async def delete(db: AsyncSession, id: int):
        res = await db.execute(select(PickCategory).where(PickCategory.id == id))
        obj = res.scalar_one_or_none()
        if not obj:
            return None
        await db.delete(obj)
        await db.commit()
        return True
