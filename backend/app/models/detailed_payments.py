from sqlalchemy import Column, Integer, String, Date, Time, Numeric, TIMESTAMP, ForeignKey
from sqlalchemy.sql import func
from ..core.database import Base

class DetailedPayment(Base):
    __tablename__ = "detailed_payments"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    shift_id = Column(Integer, ForeignKey("shifts.id"), nullable=True)
    amount = Column(Numeric(12, 2), nullable=False)
    payment_date = Column(Date, nullable=True)
    description = Column(String(255), nullable=True)
    created_at = Column(TIMESTAMP, server_default=func.now())
