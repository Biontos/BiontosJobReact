from sqlalchemy import Column, Integer, String, Date, Time, Numeric, TIMESTAMP, ForeignKey
from sqlalchemy.sql import func
from ..core.database import Base

class UserBonusPenalty(Base):
    __tablename__ = "user_bonus_penalty"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    kind = Column(String(20), nullable=False)  # bonus | penalty
    amount = Column(Numeric(12, 2), nullable=False)
    reason = Column(String(255), nullable=True)
    created_at = Column(TIMESTAMP, server_default=func.now())
