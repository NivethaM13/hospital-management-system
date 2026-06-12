from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.doctor import DoctorCreate

from app.crud.doctor import (
    create_doctor,
    get_doctors,
    get_doctor_by_id,
    update_doctor,
    delete_doctor
)

router = APIRouter()


@router.post("/doctors")
def add_doctor(
    doctor: DoctorCreate,
    db: Session = Depends(get_db)
):
    return create_doctor(db, doctor)


@router.get("/doctors")
def view_doctors(
    db: Session = Depends(get_db)
):
    return get_doctors(db)


@router.get("/doctors/{doctor_id}")
def view_doctor(
    doctor_id: int,
    db: Session = Depends(get_db)
):
    return get_doctor_by_id(
        db,
        doctor_id
    )


@router.put("/doctors/{doctor_id}")
def edit_doctor(
    doctor_id: int,
    doctor: DoctorCreate,
    db: Session = Depends(get_db)
):
    return update_doctor(
        db,
        doctor_id,
        doctor
    )


@router.delete("/doctors/{doctor_id}")
def remove_doctor(
    doctor_id: int,
    db: Session = Depends(get_db)
):
    return delete_doctor(
        db,
        doctor_id
    )