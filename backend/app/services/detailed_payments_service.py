from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..models.detailed_payments import DetailedPayment

class DetailedPaymentsService:
    @staticmethod
    async def get_all(db: AsyncSession):
        res = await db.execute(select(DetailedPayment))
        return res.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, id: int):
        res = await db.execute(select(DetailedPayment).where(DetailedPayment.id == id))
        return res.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, data):
        obj = DetailedPayment(**data.dict())
        db.add(obj)
        await db.commit()
        await db.refresh(obj)
        return obj

    @staticmethod
    async def update(db: AsyncSession, id: int, data):
        res = await db.execute(select(DetailedPayment).where(DetailedPayment.id == id))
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
        res = await db.execute(select(DetailedPayment).where(DetailedPayment.id == id))
        obj = res.scalar_one_or_none()
        if not obj:
            return None
        await db.delete(obj)
        await db.commit()
        return True
