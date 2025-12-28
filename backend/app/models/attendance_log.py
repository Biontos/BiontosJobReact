from sqlalchemy import Column, Integer, String, Date, Time, Numeric, TIMESTAMP, ForeignKey
from sqlalchemy.sql import func
from ..core.database import Base

class AttendanceLog(Base):
    __tablename__ = "attendance_log"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    shift_id = Column(Integer, ForeignKey("shifts.id"), nullable=True)
    status = Column(String(30), nullable=True)
    check_in = Column(TIMESTAMP, nullable=True)
    check_out = Column(TIMESTAMP, nullable=True)
    created_at = Column(TIMESTAMP, server_default=func.now())
