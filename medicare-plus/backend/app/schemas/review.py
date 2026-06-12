from pydantic import BaseModel


class ReviewCreate(BaseModel):
    patient_name: str
    doctor_name: str
    rating: int
    comment: str


class ReviewResponse(BaseModel):
    id: int
    patient_name: str
    doctor_name: str
    rating: int
    comment: str

    class Config:
        from_attributes = True