from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.patient import Patient
from app.models.doctor import Doctor

router = APIRouter()


@router.get("/search/patients")
def search_patients(
    name: str,
    db: Session = Depends(get_db)
):
    return (
        db.query(Patient)
        .filter(Patient.full_name.contains(name))
        .all()
    )


@router.get("/search/doctors")
def search_doctors(
    name: str,
    db: Session = Depends(get_db)
):
    return (
        db.query(Doctor)
        .filter(Doctor.full_name.contains(name))
        .all()
    )