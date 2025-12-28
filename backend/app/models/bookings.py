# app/models/bookings.py
from sqlalchemy import Column, Integer, Date, Time, String, TIMESTAMP, ForeignKey
from sqlalchemy.sql import func
from ..core.database import Base

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    process_id = Column(Integer, ForeignKey("processes.id"))
    shift_date = Column(Date)
    start_time = Column(Time)
    end_time = Column(Time)
    status = Column(String(20))
    created_at = Column(TIMESTAMP, server_default=func.now())
