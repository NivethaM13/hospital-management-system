from sqlalchemy import (
    Column,
    Integer,
    String,
    Text
)

from app.database import Base


class PatientFeedback(Base):
    __tablename__ = "patient_feedbacks"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    patient_name = Column(
        String(100)
    )

    feedback = Column(
        Text
    )

    rating = Column(
        Integer
    )