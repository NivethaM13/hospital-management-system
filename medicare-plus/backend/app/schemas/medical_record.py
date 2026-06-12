from pydantic import BaseModel


class MedicalRecordCreate(BaseModel):
    patient_name: str
    diagnosis: str
    treatment: str
    doctor_name: str
    visit_date: str


class MedicalRecordResponse(BaseModel):
    id: int
    patient_name: str
    diagnosis: str
    treatment: str
    doctor_name: str
    visit_date: str

    class Config:
        from_attributes = True