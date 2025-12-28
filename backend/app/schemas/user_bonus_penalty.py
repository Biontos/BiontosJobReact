from __future__ import annotations
from datetime import date, datetime, time
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class UserBonusPenaltyCreate(BaseModel):
    user_id: int
    kind: str = Field(description="bonus or penalty")
    amount: float
    reason: str | None = None

class UserBonusPenaltyOut(ORMModel):
    id: int
    user_id: int | None = None
    kind: str | None = None
    amount: float | None = None
    reason: str | None = None
    created_at: datetime | None = None
