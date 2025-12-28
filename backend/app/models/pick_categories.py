from sqlalchemy import Column, Integer, String, Date, Time, Numeric, TIMESTAMP, ForeignKey
from sqlalchemy.sql import func
from ..core.database import Base
class PickCategory(Base):
    __tablename__ = "pick_categories"

    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False, unique=True)
    description = Column(String(255), nullable=True)
