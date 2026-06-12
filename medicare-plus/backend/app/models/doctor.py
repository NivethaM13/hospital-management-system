from sqlalchemy import Column, Integer, String

from app.database import Base


class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(100))
    specialization = Column(String(100))
    phone = Column(String(20))
    email = Column(String(100))
    experience = Column(Integer)