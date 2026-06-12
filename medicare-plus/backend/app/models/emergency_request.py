from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime

from app.database import Base


class EmergencyRequest(Base):
    __tablename__ = "emergency_requests"

    id = Column(Integer, primary_key=True, index=True)

    patient_name = Column(String(100), nullable=False)

    phone = Column(String(20), nullable=False)

    emergency_type = Column(String(100), nullable=False)

    description = Column(String(1000))

    priority = Column(String(20), default="Medium")

    status = Column(String(30), default="Pending")

    created_at = Column(DateTime, default=datetime.utcnow)