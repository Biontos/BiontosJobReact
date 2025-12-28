from __future__ import annotations
from datetime import date, datetime, time
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class HourlyRateCreate(BaseModel):
    process_id: int
    rate: float
    effective_from: date | None = None

class HourlyRateUpdate(BaseModel):
    process_id: int | None = None
    rate: float | None = None
    effective_from: date | None = None

class HourlyRateOut(ORMModel):
    id: int
    process_id: int | None = None
    rate: float | None = None
    effective_from: date | None = None
    created_at: datetime | None = None
