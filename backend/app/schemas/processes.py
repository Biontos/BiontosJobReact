from __future__ import annotations
from datetime import date, datetime, time
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class ProcessCreate(BaseModel):
    name: str
    description: str | None = None

class ProcessUpdate(BaseModel):
    name: str | None = None
    description: str | None = None

class ProcessOut(ORMModel):
    id: int
    name: str
    description: str | None = None
