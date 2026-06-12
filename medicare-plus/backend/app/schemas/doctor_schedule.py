from pydantic import BaseModel


class DoctorScheduleCreate(BaseModel):
    doctor_name: str
    available_day: str
    start_time: str
    end_time: str


class DoctorScheduleResponse(BaseModel):
    id: int
    doctor_name: str
    available_day: str
    start_time: str
    end_time: str

    class Config:
        from_attributes = True