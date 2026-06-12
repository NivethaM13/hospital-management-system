from sqlalchemy import Column, Integer, String

from app.database import Base


class LabTest(Base):
    __tablename__ = "lab_tests"

    id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String(100))
    test_name = Column(String(100))
    result = Column(String(255))
    status = Column(String(50))
    test_date = Column(String(50))