from pydantic import BaseModel


class PatientFeedbackCreate(BaseModel):
    patient_name: str
    feedback: str
    rating: int


class PatientFeedbackResponse(
    PatientFeedbackCreate
):
    id: int

    class Config:
        from_attributes = True