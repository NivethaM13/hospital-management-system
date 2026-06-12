from pydantic import BaseModel

class VideoConsultationCreate(BaseModel):
    appointment_id: int
    doctor_id: int
    patient_id: int

class VideoConsultationResponse(BaseModel):
    id: int
    appointment_id: int
    doctor_id: int
    patient_id: int
    room_name: str
    meeting_link: str

    class Config:
        from_attributes = True