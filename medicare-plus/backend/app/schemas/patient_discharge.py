from pydantic import BaseModel
from datetime import date


class PatientDischargeCreate(BaseModel):
    patient_id: int
    doctor_id: int
    appointment_id: int

    discharge_date: date

    discharge_summary: str

    doctor_remarks: str

    final_status: str


class PatientDischargeResponse(BaseModel):
    id: int

    patient_id: int
    doctor_id: int
    appointment_id: int

    discharge_date: date

    discharge_summary: str

    doctor_remarks: str

    final_status: str

    class Config:
        from_attributes = True