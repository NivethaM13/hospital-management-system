from sqlalchemy import Column, Integer, String

from app.database import Base


class MedicalRecord(Base):
    __tablename__ = "medical_records"

    id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String(100))
    diagnosis = Column(String(255))
    treatment = Column(String(255))
    doctor_name = Column(String(100))
    visit_date = Column(String(50))