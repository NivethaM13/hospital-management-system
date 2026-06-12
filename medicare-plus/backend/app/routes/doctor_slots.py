from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.doctor_slot import DoctorSlot
from app.schemas.doctor_slot import DoctorSlotCreate


def get_current_role():
    return "admin"


router = APIRouter(
    prefix="/doctor-slots",
    tags=["Doctor Slots"]
)


@router.post("/create")
def create_slot(
    slot: DoctorSlotCreate,
    db: Session = Depends(get_db),
    role: str = Depends(get_current_role)
):

    if role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only admin can create slots"
        )

    new_slot = DoctorSlot(
        doctor_id=slot.doctor_id,
        slot_date=slot.slot_date,
        start_time=slot.start_time,
        end_time=slot.end_time
    )

    db.add(new_slot)
    db.commit()
    db.refresh(new_slot)

    return {
        "message": "Slot Created",
        "slot_id": new_slot.id
    }

@router.get("/")
def get_all_slots(
    db: Session = Depends(get_db)
):
    slots = db.query(
        DoctorSlot
    ).all()

    return slots 


@router.put("/{slot_id}/book")
def book_slot(
    slot_id: int,
    db: Session = Depends(get_db)
):
    slot = db.query(
        DoctorSlot
    ).filter(
        DoctorSlot.id == slot_id
    ).first()

    if not slot:
        raise HTTPException(
            status_code=404,
            detail="Slot not found"
        )

    if slot.is_booked:
        raise HTTPException(
            status_code=400,
            detail="Slot already booked"
        )

    slot.is_booked = True

    db.commit()
    db.refresh(slot)

    return {
        "message": "Slot Booked Successfully",
        "slot_id": slot.id
    }


@router.delete("/{slot_id}")
def delete_slot(
    slot_id: int,
    db: Session = Depends(get_db)
):
    slot = db.query(
        DoctorSlot
    ).filter(
        DoctorSlot.id == slot_id
    ).first()

    if not slot:
        raise HTTPException(
            status_code=404,
            detail="Slot not found"
        )

    db.delete(slot)
    db.commit()

    return {
        "message": "Slot Deleted"
    }


@router.put("/{slot_id}")
def update_slot(
    slot_id: int,
    slot: DoctorSlotCreate,
    db: Session = Depends(get_db)
):
    existing_slot = db.query(
        DoctorSlot
    ).filter(
        DoctorSlot.id == slot_id
    ).first()

    if not existing_slot:
        raise HTTPException(
            status_code=404,
            detail="Slot not found"
        )

    existing_slot.doctor_id = slot.doctor_id
    existing_slot.slot_date = slot.slot_date
    existing_slot.start_time = slot.start_time
    existing_slot.end_time = slot.end_time

    db.commit()
    db.refresh(existing_slot)

    return {
        "message": "Slot Updated"
    }