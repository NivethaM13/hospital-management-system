from sqlalchemy import Column, Integer, String

from app.database import Base


class EmergencyContact(Base):
    __tablename__ = "emergency_contacts"

    id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String(100))
    contact_name = Column(String(100))
    relationship = Column(String(100))
    phone_number = Column(String(20))