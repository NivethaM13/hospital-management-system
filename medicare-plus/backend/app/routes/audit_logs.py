from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.audit_log import AuditLogCreate

from app.crud.audit_log import (
    create_audit_log,
    get_audit_logs,
    get_audit_log_by_id
)

router = APIRouter()


@router.post("/audit-logs")
def add_audit_log(
    audit_log: AuditLogCreate,
    db: Session = Depends(get_db)
):
    return create_audit_log(
        db,
        audit_log
    )


@router.get("/audit-logs")
def view_audit_logs(
    db: Session = Depends(get_db)
):
    return get_audit_logs(db)


@router.get("/audit-logs/{log_id}")
def view_audit_log(
    log_id: int,
    db: Session = Depends(get_db)
):
    return get_audit_log_by_id(
        db,
        log_id
    )