from __future__ import annotations
from datetime import date, datetime, time
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class PayoutCreate(BaseModel):
    user_id: int
    period_start: date
    period_end: date
    amount: float
    status: str | None = "created"

class PayoutUpdate(BaseModel):
    user_id: int | None = None
    period_start: date | None = None
    period_end: date | None = None
    amount: float | None = None
    status: str | None = None

class PayoutOut(ORMModel):
    id: int
    user_id: int | None = None
    period_start: date | None = None
    period_end: date | None = None
    amount: float | None = None
    status: str | None = None
    created_at: datetime | None = None
