from pydantic import BaseModel


class InsuranceCreate(BaseModel):
    patient_name: str
    provider_name: str
    policy_number: str
    coverage_amount: float
    status: str


class InsuranceResponse(BaseModel):
    id: int
    patient_name: str
    provider_name: str
    policy_number: str
    coverage_amount: float
    status: str

    class Config:
        from_attributes = True