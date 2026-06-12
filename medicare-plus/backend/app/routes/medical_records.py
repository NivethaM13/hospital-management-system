from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.medical_record import MedicalRecordCreate

from app.crud.medical_record import (
    create_medical_record,
    get_medical_records,
    get_medical_record_by_id,
    update_medical_record,
    delete_medical_record
)

router = APIRouter()


@router.post("/medical-records")
def add_medical_record(
    medical_record: MedicalRecordCreate,
    db: Session = Depends(get_db)
):
    return create_medical_record(
        db,
        medical_record
    )


@router.get("/medical-records")
def view_medical_records(
    db: Session = Depends(get_db)
):
    return get_medical_records(db)


@router.get("/medical-records/{record_id}")
def view_medical_record(
    record_id: int,
    db: Session = Depends(get_db)
):
    return get_medical_record_by_id(
        db,
        record_id
    )


@router.put("/medical-records/{record_id}")
def edit_medical_record(
    record_id: int,
    medical_record: MedicalRecordCreate,
    db: Session = Depends(get_db)
):
    return update_medical_record(
        db,
        record_id,
        medical_record
    )


@router.delete("/medical-records/{record_id}")
def remove_medical_record(
    record_id: int,
    db: Session = Depends(get_db)
):
    return delete_medical_record(
        db,
        record_id
    )