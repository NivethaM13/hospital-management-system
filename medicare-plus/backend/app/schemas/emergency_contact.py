from pydantic import BaseModel


class EmergencyContactCreate(BaseModel):
    patient_name: str
    contact_name: str
    relationship: str
    phone_number: str


class EmergencyContactResponse(BaseModel):
    id: int
    patient_name: str
    contact_name: str
    relationship: str
    phone_number: str

    class Config:
        from_attributes = True