from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.database import Base


class CheckIn(Base):
    __tablename__ = "check_ins"

    id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(Integer, nullable=False)

    appointment_id = Column(Integer, nullable=False)

    queue_number = Column(Integer)

    check_in_time = Column(
        DateTime,
        server_default=func.now()
    )

    status = Column(
        String(50),
        default="Checked In"
    )