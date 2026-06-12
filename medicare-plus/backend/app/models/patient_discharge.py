from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Date
)

from app.database import Base


class PatientDischarge(Base):
    __tablename__ = "patient_discharges"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, nullable=False)
    doctor_id = Column(Integer, nullable=False)
    appointment_id = Column(Integer, nullable=False)

    discharge_date = Column(Date, nullable=False)

    discharge_summary = Column(Text)

    doctor_remarks = Column(Text)

    final_status = Column(String(100))