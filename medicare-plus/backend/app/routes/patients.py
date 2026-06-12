from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.patient import PatientCreate

from app.crud.patient import (
    create_patient,
    get_patients,
    get_patient_by_id,
    update_patient,
    delete_patient
)

router = APIRouter()


@router.post("/patients")
def add_patient(
    patient: PatientCreate,
    db: Session = Depends(get_db)
):
    return create_patient(db, patient)


@router.get("/patients")
def view_patients(
    db: Session = Depends(get_db)
):
    return get_patients(db)


@router.get("/patients/{patient_id}")
def view_patient(
    patient_id: int,
    db: Session = Depends(get_db)
):
    return get_patient_by_id(
        db,
        patient_id
    )


@router.put("/patients/{patient_id}")
def edit_patient(
    patient_id: int,
    patient: PatientCreate,
    db: Session = Depends(get_db)
):
    return update_patient(
        db,
        patient_id,
        patient
    )


@router.delete("/patients/{patient_id}")
def remove_patient(
    patient_id: int,
    db: Session = Depends(get_db)
):
    return delete_patient(
        db,
        patient_id
    )