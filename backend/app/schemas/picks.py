from __future__ import annotations
from datetime import date, datetime, time
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class PickCreate(BaseModel):
    category_id: int
    name: str
    unit: str | None = None

class PickUpdate(BaseModel):
    category_id: int | None = None
    name: str | None = None
    unit: str | None = None

class PickOut(ORMModel):
    id: int
    category_id: int | None = None
    name: str | None = None
    unit: str | None = None
    created_at: datetime | None = None
