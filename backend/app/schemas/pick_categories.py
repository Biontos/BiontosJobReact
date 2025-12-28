from __future__ import annotations
from datetime import date, datetime, time
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class PickCategoryCreate(BaseModel):
    name: str
    description: str | None = None

class PickCategoryUpdate(BaseModel):
    name: str | None = None
    description: str | None = None

class PickCategoryOut(ORMModel):
    id: int
    name: str
    description: str | None = None
