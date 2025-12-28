from __future__ import annotations
from datetime import date, datetime, time
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class ShiftCreate(BaseModel):
    process_id: int
    shift_date: date
    start_time: time
    end_time: time
    capacity: int | None = None

class ShiftUpdate(BaseModel):
    process_id: int | None = None
    shift_date: date | None = None
    start_time: time | None = None
    end_time: time | None = None
    capacity: int | None = None

class ShiftOut(ORMModel):
    id: int
    process_id: int | None = None
    shift_date: date | None = None
    start_time: time | None = None
    end_time: time | None = None
    capacity: int | None = None
