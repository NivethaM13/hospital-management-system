from sqlalchemy import Column, Integer, String, Text, TIMESTAMP
from app.database import Base
from sqlalchemy.sql import func

class VideoConsultation(Base):
    __tablename__ = "video_consultations"

    id = Column(Integer, primary_key=True, index=True)
    appointment_id = Column(Integer, nullable=False)
    doctor_id = Column(Integer, nullable=False)
    patient_id = Column(Integer, nullable=False)
    room_name = Column(String(255))
    meeting_link = Column(Text)
    status = Column(String(50), default="Scheduled")
    created_at = Column(TIMESTAMP, server_default=func.now())