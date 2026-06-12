from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.patient import Patient
from app.models.appointment import Appointment
from app.models.doctor import Doctor

from app.models.bill import Bill

router = APIRouter()


@router.get("/reports/patients")
def patient_report(
    db: Session = Depends(get_db)
):
    return db.query(Patient).all()


@router.get("/reports/doctors")
def doctor_report(
    db: Session = Depends(get_db)
):
    return db.query(Doctor).all()


@router.get("/reports/appointments")
def appointment_report(
    db: Session = Depends(get_db)
):
    return db.query(Appointment).all()



@router.get("/reports/bills")
def bill_report(
    db: Session = Depends(get_db)
):
    return db.query(Bill).all()