from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..services.users_service import UsersService
from ..core.security import require_role


router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/", dependencies=[Depends(require_role("admin"))])
async def list_users(db: AsyncSession = Depends(get_session)):
    return await UsersService.get_all(db)