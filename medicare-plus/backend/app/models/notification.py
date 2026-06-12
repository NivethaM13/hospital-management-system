from sqlalchemy import Column, Integer, String

from app.database import Base


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    recipient_name = Column(String(100))
    message = Column(String(255))
    notification_type = Column(String(50))
    status = Column(String(50))