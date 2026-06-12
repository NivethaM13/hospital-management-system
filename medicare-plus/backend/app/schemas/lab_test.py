from pydantic import BaseModel


class LabTestCreate(BaseModel):
    patient_name: str
    test_name: str
    result: str
    status: str
    test_date: str


class LabTestResponse(BaseModel):
    id: int
    patient_name: str
    test_name: str
    result: str
    status: str
    test_date: str

    class Config:
        from_attributes = True