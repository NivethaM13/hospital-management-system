from pydantic import BaseModel


class BillCreate(BaseModel):
    patient_name: str
    bill_date: str
    amount: float
    payment_status: str


class BillResponse(BaseModel):
    id: int
    patient_name: str
    bill_date: str
    amount: float
    payment_status: str

    class Config:
        from_attributes = True