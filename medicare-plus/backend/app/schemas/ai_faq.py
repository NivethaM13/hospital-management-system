from pydantic import BaseModel


class AIFAQCreate(BaseModel):
    question: str
    answer: str


class AIFAQResponse(BaseModel):
    id: int
    question: str
    answer: str

    class Config:
        from_attributes = True