from pydantic import BaseModel


class AuditLogCreate(BaseModel):
    action: str
    username: str
    timestamp: str


class AuditLogResponse(BaseModel):
    id: int
    action: str
    username: str
    timestamp: str

    class Config:
        from_attributes = True