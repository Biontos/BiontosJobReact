import asyncio
from app.core.database import async_session, engine, Base
from app.models.users import User
from app.core.security import hash_password

async def create_admin(email: str, password: str, full_name: str = "Admin"):
    async with async_session() as session:
        admin = User(full_name=full_name, email=email, password_hash=hash_password(password), role="admin")
        session.add(admin)
        await session.commit()
        print("Admin created:", email)

if __name__ == "__main__":
    import sys
    if len(sys.argv) < 3:
        print("Usage: python scripts/create_admin.py admin@example.com password123")
        raise SystemExit(1)
    asyncio.run(create_admin(sys.argv[1], sys.argv[2]))