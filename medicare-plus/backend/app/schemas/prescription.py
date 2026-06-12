from pydantic import BaseModel


class PrescriptionCreate(BaseModel):
    patient_name: str
    doctor_name: str
    medicine_name: str
    dosage: str
    instructions: str


class PrescriptionResponse(BaseModel):
    id: int
    patient_name: str
    doctor_name: str
    medicine_name: str
    dosage: str
    instructions: str

    class Config:
        from_attributes = True