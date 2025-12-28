from __future__ import annotations
from datetime import date, datetime, time
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class DetailedPaymentCreate(BaseModel):
    user_id: int
    shift_id: int | None = None
    amount: float
    payment_date: date | None = None
    description: str | None = None

class DetailedPaymentUpdate(BaseModel):
    user_id: int | None = None
    shift_id: int | None = None
    amount: float | None = None
    payment_date: date | None = None
    description: str | None = None

class DetailedPaymentOut(ORMModel):
    id: int
    user_id: int | None = None
    shift_id: int | None = None
    amount: float | None = None
    payment_date: date | None = None
    description: str | None = None
    created_at: datetime | None = None
