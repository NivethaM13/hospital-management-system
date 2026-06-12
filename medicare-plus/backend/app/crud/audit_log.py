from sqlalchemy.orm import Session

from app.models.audit_log import AuditLog
from app.schemas.audit_log import AuditLogCreate


def create_audit_log(
    db: Session,
    audit_log: AuditLogCreate
):

    db_log = AuditLog(
        action=audit_log.action,
        username=audit_log.username,
        timestamp=audit_log.timestamp
    )

    db.add(db_log)
    db.commit()
    db.refresh(db_log)

    return db_log


def get_audit_logs(db: Session):
    return db.query(AuditLog).all()


def get_audit_log_by_id(
    db: Session,
    log_id: int
):
    log = (
        db.query(AuditLog)
        .filter(AuditLog.id == log_id)
        .first()
    )

    if not log:
        return {"message": "Audit log not found"}

    return log