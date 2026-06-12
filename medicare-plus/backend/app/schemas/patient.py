from pydantic import BaseModel


class PatientCreate(BaseModel):
    full_name: str
    age: int
    gender: str
    phone: str
    address: str


class PatientResponse(BaseModel):
    id: int
    full_name: str
    age: int
    gender: str
    phone: str
    address: str

    class Config:
        from_attributes = True