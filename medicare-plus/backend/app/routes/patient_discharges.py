from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.patient_discharge import PatientDischarge
from app.schemas.patient_discharge import (
    PatientDischargeCreate
)

router = APIRouter(
    prefix="/patient-discharges",
    tags=["Patient Discharges"]
)


@router.post("/create")
def create_discharge(
    discharge: PatientDischargeCreate,
    db: Session = Depends(get_db)
):

    new_discharge = PatientDischarge(
        patient_id=discharge.patient_id,
        doctor_id=discharge.doctor_id,
        appointment_id=discharge.appointment_id,
        discharge_date=discharge.discharge_date,
        discharge_summary=discharge.discharge_summary,
        doctor_remarks=discharge.doctor_remarks,
        final_status=discharge.final_status
    )

    db.add(new_discharge)
    db.commit()
    db.refresh(new_discharge)

    return {
        "message": "Patient Discharged",
        "discharge_id": new_discharge.id
    }


@router.get("/")
def get_all_discharges(
    db: Session = Depends(get_db)
):
    return db.query(
        PatientDischarge
    ).all()


@router.put("/{discharge_id}")
def update_discharge(
    discharge_id: int,
    discharge: PatientDischargeCreate,
    db: Session = Depends(get_db)
):
    existing_discharge = db.query(
        PatientDischarge
    ).filter(
        PatientDischarge.id == discharge_id
    ).first()

    if not existing_discharge:
        return {
            "message": "Discharge not found"
        }

    existing_discharge.patient_id = discharge.patient_id
    existing_discharge.doctor_id = discharge.doctor_id
    existing_discharge.appointment_id = discharge.appointment_id
    existing_discharge.discharge_date = discharge.discharge_date
    existing_discharge.discharge_summary = discharge.discharge_summary
    existing_discharge.doctor_remarks = discharge.doctor_remarks
    existing_discharge.final_status = discharge.final_status

    db.commit()
    db.refresh(existing_discharge)

    return {
        "message": "Discharge Updated"
    }


@router.delete("/{discharge_id}")
def delete_discharge(
    discharge_id: int,
    db: Session = Depends(get_db)
):
    discharge = db.query(
        PatientDischarge
    ).filter(
        PatientDischarge.id == discharge_id
    ).first()

    if not discharge:
        return {
            "message": "Discharge not found"
        }

    db.delete(discharge)
    db.commit()

    return {
        "message": "Discharge Deleted"
    }
