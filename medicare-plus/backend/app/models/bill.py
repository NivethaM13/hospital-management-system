from sqlalchemy import Column, Integer, String, Float

from app.database import Base


class Bill(Base):
    __tablename__ = "bills"

    id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String(100))
    bill_date = Column(String(50))
    amount = Column(Float)
    payment_status = Column(String(50))