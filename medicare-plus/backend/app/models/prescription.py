from sqlalchemy import Column, Integer, String

from app.database import Base


class Prescription(Base):
    __tablename__ = "prescriptions"

    id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String(100))
    doctor_name = Column(String(100))
    medicine_name = Column(String(100))
    dosage = Column(String(100))
    instructions = Column(String(255))