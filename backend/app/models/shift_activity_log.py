from sqlalchemy import Column, Integer, String, Date, Time, Numeric, TIMESTAMP, ForeignKey
from sqlalchemy.sql import func
from ..core.database import Base

class ShiftActivityLog(Base):
    __tablename__ = "shift_activity_log"

    id = Column(Integer, primary_key=True)
    shift_id = Column(Integer, ForeignKey("shifts.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    action = Column(String(100), nullable=False)
    timestamp = Column(TIMESTAMP, server_default=func.now())
