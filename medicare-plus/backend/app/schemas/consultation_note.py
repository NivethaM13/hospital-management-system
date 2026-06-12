from pydantic import BaseModel
from datetime import date, datetime


class ConsultationNoteCreate(BaseModel):
    patient_id: int
    doctor_id: int
    appointment_id: int

    symptoms: str
    diagnosis: str
    treatment_plan: str

    follow_up_date: date


class ConsultationNoteResponse(BaseModel):
    id: int

    patient_id: int
    doctor_id: int
    appointment_id: int

    symptoms: str
    diagnosis: str
    treatment_plan: str

    follow_up_date: date

    created_at: datetime

    class Config:
        from_attributes = True