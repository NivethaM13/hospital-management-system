from sqlalchemy import Column, Integer, String

from app.database import Base


class DoctorSchedule(Base):
    __tablename__ = "doctor_schedules"

    id = Column(Integer, primary_key=True, index=True)
    doctor_name = Column(String(100))
    available_day = Column(String(50))
    start_time = Column(String(50))
    end_time = Column(String(50))