from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.appointment import AppointmentCreate

from app.crud.appointment import (
    create_appointment,
    get_appointments,
    get_appointment_by_id,
    update_appointment,
    delete_appointment
)

router = APIRouter()


@router.post("/appointments")
def add_appointment(
    appointment: AppointmentCreate,
    db: Session = Depends(get_db)
):
    return create_appointment(db, appointment)


@router.get("/appointments")
def view_appointments(
    db: Session = Depends(get_db)
):
    return get_appointments(db)


@router.get("/appointments/{appointment_id}")
def view_appointment(
    appointment_id: int,
    db: Session = Depends(get_db)
):
    return get_appointment_by_id(
        db,
        appointment_id
    )


@router.put("/appointments/{appointment_id}")
def edit_appointment(
    appointment_id: int,
    appointment: AppointmentCreate,
    db: Session = Depends(get_db)
):
    return update_appointment(
        db,
        appointment_id,
        appointment
    )


@router.delete("/appointments/{appointment_id}")
def remove_appointment(
    appointment_id: int,
    db: Session = Depends(get_db)
):
    return delete_appointment(
        db,
        appointment_id
    )