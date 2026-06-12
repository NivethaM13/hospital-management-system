from sqlalchemy import Column, Integer, String

from app.database import Base


class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(100))
    age = Column(Integer)
    gender = Column(String(20))
    phone = Column(String(20))
    address = Column(String(255))