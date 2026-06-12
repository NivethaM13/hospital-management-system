from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.check_in import CheckIn
from app.schemas.check_in import CheckInCreate


router = APIRouter(
    prefix="/check-ins",
    tags=["Check Ins"]
)

@router.post("/create")
def create_check_in(
    check_in: CheckInCreate,
    db: Session = Depends(get_db)
):

    last_check_in = db.query(CheckIn)\
        .order_by(CheckIn.queue_number.desc())\
        .first()

    next_queue = 1

    if last_check_in and last_check_in.queue_number:
        next_queue = last_check_in.queue_number + 1

    new_check_in = CheckIn(
        patient_id=check_in.patient_id,
        appointment_id=check_in.appointment_id,
        queue_number=next_queue
    )

    db.add(new_check_in)
    db.commit()
    db.refresh(new_check_in)

    return {
        "message": "Patient Checked In",
        "queue_number": new_check_in.queue_number,
        "check_in_id": new_check_in.id
    }

@router.get("/")
def get_all_check_ins(
    db: Session = Depends(get_db)
):
    return db.query(CheckIn).all()

@router.put("/{check_in_id}/status")
def update_status(
    check_in_id: int,
    status: str,
    db: Session = Depends(get_db)
):

    check_in = db.query(CheckIn).filter(
        CheckIn.id == check_in_id
    ).first()

    if not check_in:
        return {
            "message": "Check In not found"
        }

    check_in.status = status

    db.commit()
    db.refresh(check_in)

    return {
        "message": "Status Updated",
        "status": check_in.status
    }