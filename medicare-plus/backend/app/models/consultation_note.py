from sqlalchemy import (
    Column,
    Integer,
    Text,
    Date,
    DateTime
)

from sqlalchemy.sql import func

from app.database import Base


class ConsultationNote(Base):
    __tablename__ = "consultation_notes"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, nullable=False)
    doctor_id = Column(Integer, nullable=False)
    appointment_id = Column(Integer, nullable=False)

    symptoms = Column(Text)
    diagnosis = Column(Text)
    treatment_plan = Column(Text)

    follow_up_date = Column(Date)

    created_at = Column(
        DateTime,
        server_default=func.now()
    )