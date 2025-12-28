# app/models/processes.py
from sqlalchemy import Column, Integer, String, Text
from ..core.database import Base

class Process(Base):
    __tablename__ = "processes"

    id = Column(Integer, primary_key=True)
    name = Column(String(100))
    description = Column(Text)
