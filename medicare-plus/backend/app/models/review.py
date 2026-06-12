from sqlalchemy import Column, Integer, String

from app.database import Base


class Review(Base):
    __tablename__ = "reviews"

    id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String(100))
    doctor_name = Column(String(100))
    rating = Column(Integer)
    comment = Column(String(255))