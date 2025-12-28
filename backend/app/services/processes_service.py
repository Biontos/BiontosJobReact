from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..models.processes import Process

class ProcessService:

    @staticmethod
    async def get_all(db: AsyncSession):
        result = await db.execute(select(Process))
        return result.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, id: int):
        result = await db.execute(select(Process).where(Process.id == id))
        return result.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, data):
        obj = Process(**data.dict())
        db.add(obj)
        await db.commit()
        await db.refresh(obj)
        return obj

    @staticmethod
    async def update(db: AsyncSession, id: int, data):
        result = await db.execute(select(Process).where(Process.id == id))
        obj = result.scalar_one_or_none()
        if not obj:
            return None

        for k, v in data.dict(exclude_unset=True).items():
            setattr(obj, k, v)

        await db.commit()
        await db.refresh(obj)
        return obj

    @staticmethod
    async def delete(db: AsyncSession, id: int):
        result = await db.execute(select(Process).where(Process.id == id))
        obj = result.scalar_one_or_none()
        if not obj:
            return None

        await db.delete(obj)
        await db.commit()
        return True
