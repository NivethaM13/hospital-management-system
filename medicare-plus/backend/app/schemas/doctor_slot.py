from pydantic import BaseModel
from datetime import date, time


class DoctorSlotCreate(BaseModel):
    doctor_id: int
    slot_date: date
    start_time: time
    end_time: time


class DoctorSlotResponse(BaseModel):
    id: int
    doctor_id: int
    slot_date: date
    start_time: time
    end_time: time
    is_booked: bool

    class Config:
        from_attributes = True