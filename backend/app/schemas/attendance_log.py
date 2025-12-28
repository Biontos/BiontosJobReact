from __future__ import annotations
from datetime import date, datetime, time
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field


class ORMModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)

class AttendanceCreate(BaseModel):
    user_id: int
    shift_id: int | None = None
    status: str | None = None
    check_in: datetime | None = None
    check_out: datetime | None = None

class AttendanceUpdate(BaseModel):
    status: str | None = None
    check_in: datetime | None = None
    check_out: datetime | None = None

class AttendanceOut(ORMModel):
    id: int
    user_id: int | None = None
    shift_id: int | None = None
    status: str | None = None
    check_in: datetime | None = None
    check_out: datetime | None = None
    created_at: datetime | None = None
