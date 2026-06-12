from sqlalchemy import Column, Integer, String

from app.database import Base


class AIFAQ(Base):
    __tablename__ = "ai_faqs"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    question = Column(
        String(255),
        nullable=False
    )

    answer = Column(
        String(1000),
        nullable=False
    )