from __future__ import annotations
from datetime import date, datetime, time
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class BookingCreate(BaseModel):
    user_id: int
    process_id: int
    shift_date: date
    start_time: time
    end_time: time
    status: str | None = "pending"

class BookingUpdate(BaseModel):
    user_id: int | None = None
    process_id: int | None = None
    shift_date: date | None = None
    start_time: time | None = None
    end_time: time | None = None
    status: str | None = None

class BookingOut(ORMModel):
    id: int
    user_id: int | None = None
    process_id: int | None = None
    shift_date: date | None = None
    start_time: time | None = None
    end_time: time | None = None
    status: str | None = None
    created_at: datetime | None = None
