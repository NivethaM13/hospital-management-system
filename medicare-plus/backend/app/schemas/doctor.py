from pydantic import BaseModel, EmailStr


class DoctorCreate(BaseModel):
    full_name: str
    specialization: str
    phone: str
    email: EmailStr
    experience: int


class DoctorResponse(BaseModel):
    id: int
    full_name: str
    specialization: str
    phone: str
    email: EmailStr
    experience: int

    class Config:
        from_attributes = True