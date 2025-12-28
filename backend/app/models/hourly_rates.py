from sqlalchemy import Column, Integer, String, Date, Time, Numeric, TIMESTAMP, ForeignKey
from sqlalchemy.sql import func
from ..core.database import Base

class HourlyRate(Base):
    __tablename__ = "hourly_rates"

    id = Column(Integer, primary_key=True)
    process_id = Column(Integer, ForeignKey("processes.id"), nullable=False)
    rate = Column(Numeric(12, 2), nullable=False)
    effective_from = Column(Date, nullable=True)
    created_at = Column(TIMESTAMP, server_default=func.now())
