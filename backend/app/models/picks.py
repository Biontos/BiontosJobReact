from sqlalchemy import Column, Integer, String, Date, Time, Numeric, TIMESTAMP, ForeignKey
from sqlalchemy.sql import func
from ..core.database import Base

class Pick(Base):
    __tablename__ = "picks"

    id = Column(Integer, primary_key=True)
    category_id = Column(Integer, ForeignKey("pick_categories.id"), nullable=False)
    name = Column(String(150), nullable=False)
    unit = Column(String(30), nullable=True)
    created_at = Column(TIMESTAMP, server_default=func.now())
