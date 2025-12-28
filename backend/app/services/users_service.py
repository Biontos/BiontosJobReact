# app/services/users_service.py
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from ..models.users import User
from ..core.security import hash_password, verify_password, create_access_token

class UsersService:
    @staticmethod
    async def get_all(db: AsyncSession):
        res = await db.execute(select(User))
        return res.scalars().all()

    @staticmethod
    async def get_by_id(db: AsyncSession, id: int):
        res = await db.execute(select(User).where(User.id == id))
        return res.scalar_one_or_none()

    @staticmethod
    async def get_by_email(db: AsyncSession, email: str):
        res = await db.execute(select(User).where(User.email == email))
        return res.scalar_one_or_none()

    @staticmethod
    async def create(db: AsyncSession, data):
        existing = await UsersService.get_by_email(db, data.email)
        if existing:
            raise ValueError("Email already registered")
        user = User(
            full_name=data.full_name,
            email=data.email,
            password_hash=hash_password(data.password),
            role=getattr(data, "role", "worker")  # allow setting role when seeding
        )
        db.add(user)
        await db.commit()
        await db.refresh(user)
        return user

    @staticmethod
    async def authenticate(db: AsyncSession, email: str, password: str):
        user = await UsersService.get_by_email(db, email)
        if not user or not verify_password(password, user.password_hash):
            return None
        token = create_access_token({"sub": str(user.id), "role": user.role})
        return {"access_token": token, "token_type": "bearer", "role": user.role}
