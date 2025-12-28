from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.users import UserCreate, UserResponse, UserLogin, TokenResponse
from ..services.users_service import UsersService
from ..core.security import get_current_user

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
async def register(
    payload: UserCreate,
    db: AsyncSession = Depends(get_session),
):
    try:
        user = await UsersService.create(db, payload)
        return user
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/login", response_model=TokenResponse)
async def login(
    payload: UserLogin,
    db: AsyncSession = Depends(get_session),
):
    res = await UsersService.authenticate(
        db,
        payload.email,
        payload.password,
    )
    if not res:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials",
        )

    return TokenResponse(access_token=res["access_token"])


@router.get("/me", response_model=UserResponse)
async def me(
    current_user=Depends(get_current_user),
):
    return current_user
