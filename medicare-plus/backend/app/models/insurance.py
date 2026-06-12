from sqlalchemy import Column, Integer, String, Float

from app.database import Base


class Insurance(Base):
    __tablename__ = "insurance"

    id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String(100))
    provider_name = Column(String(100))
    policy_number = Column(String(100))
    coverage_amount = Column(Float)
    status = Column(String(50))