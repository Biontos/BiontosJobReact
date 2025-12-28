from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from ..core.database import get_session
from ..schemas.pick_categories import PickCategoryCreate, PickCategoryUpdate, PickCategoryOut
from ..services.pick_categories_service import PickCategoryService

router = APIRouter(prefix="/pick-categories", tags=["Pick Categories"])


@router.get("/", response_model=list[PickCategoryOut])
async def list_categories(db: AsyncSession = Depends(get_session)):
    return await PickCategoryService.get_all(db)

@router.get("/{id}", response_model=PickCategoryOut)
async def get_category(id: int, db: AsyncSession = Depends(get_session)):
    c = await PickCategoryService.get_by_id(db, id)
    if not c:
        raise HTTPException(404, "Category not found")
    return c

@router.post("/", response_model=PickCategoryOut, status_code=status.HTTP_201_CREATED)
async def create_category(payload: PickCategoryCreate, db: AsyncSession = Depends(get_session)):
    return await PickCategoryService.create(db, payload)

@router.patch("/{id}", response_model=PickCategoryOut)
async def update_category(id: int, payload: PickCategoryUpdate, db: AsyncSession = Depends(get_session)):
    obj = await PickCategoryService.update(db, id, payload)
    if not obj:
        raise HTTPException(404, "Category not found")
    return obj

@router.delete("/{id}")
async def delete_category(id: int, db: AsyncSession = Depends(get_session)):
    ok = await PickCategoryService.delete(db, id)
    if not ok:
        raise HTTPException(404, "Category not found")
    return {"message": "deleted"}
