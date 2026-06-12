from pydantic import BaseModel
from datetime import datetime


class CheckInCreate(BaseModel):
    patient_id: int
    appointment_id: int


class CheckInResponse(BaseModel):
    id: int
    patient_id: int
    appointment_id: int
    queue_number: int | None
    check_in_time: datetime
    status: str

    class Config:
        from_attributes = True