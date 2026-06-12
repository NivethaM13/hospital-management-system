from pydantic import BaseModel
from typing import Optional


class EmergencyRequestCreate(BaseModel):
    patient_name: str
    phone: str
    emergency_type: str
    description: Optional[str] = None


class EmergencyRequestUpdate(BaseModel):
    patient_name: str
    phone: str
    emergency_type: str
    description: Optional[str] = None
    priority: str
    status: str


class EmergencyRequestResponse(BaseModel):
    id: int
    patient_name: str
    phone: str
    emergency_type: str
    description: Optional[str]
    priority: str
    status: str

    class Config:
        from_attributes = True