from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.prescription import PrescriptionCreate

from app.crud.prescription import (
    create_prescription,
    get_prescriptions,
    get_prescription_by_id,
    update_prescription,
    delete_prescription
)

router = APIRouter()


@router.post("/prescriptions")
def add_prescription(
    prescription: PrescriptionCreate,
    db: Session = Depends(get_db)
):
    return create_prescription(
        db,
        prescription
    )


@router.get("/prescriptions")
def view_prescriptions(
    db: Session = Depends(get_db)
):
    return get_prescriptions(db)


@router.get("/prescriptions/{prescription_id}")
def view_prescription(
    prescription_id: int,
    db: Session = Depends(get_db)
):
    return get_prescription_by_id(
        db,
        prescription_id
    )


@router.put("/prescriptions/{prescription_id}")
def edit_prescription(
    prescription_id: int,
    prescription: PrescriptionCreate,
    db: Session = Depends(get_db)
):
    return update_prescription(
        db,
        prescription_id,
        prescription
    )


@router.delete("/prescriptions/{prescription_id}")
def remove_prescription(
    prescription_id: int,
    db: Session = Depends(get_db)
):
    return delete_prescription(
        db,
        prescription_id
    )