from pydantic import BaseModel


class NotificationCreate(BaseModel):
    recipient_name: str
    message: str
    notification_type: str
    status: str


class NotificationResponse(BaseModel):
    id: int
    recipient_name: str
    message: str
    notification_type: str
    status: str

    class Config:
        from_attributes = True