from pydantic import BaseModel


class AppointmentCreate(BaseModel):
    patient_name: str
    doctor_name: str
    appointment_date: str
    appointment_time: str
    status: str


class AppointmentResponse(BaseModel):
    id: int
    patient_name: str
    doctor_name: str
    appointment_date: str
    appointment_time: str
    status: str

    class Config:
        from_attributes = True