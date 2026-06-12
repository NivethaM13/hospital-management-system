from sqlalchemy.orm import Session

from app.models.patient import Patient
from app.schemas.patient import PatientCreate


def create_patient(db: Session, patient: PatientCreate):

    db_patient = Patient(
        full_name=patient.full_name,
        age=patient.age,
        gender=patient.gender,
        phone=patient.phone,
        address=patient.address
    )

    db.add(db_patient)
    db.commit()
    db.refresh(db_patient)

    return db_patient


def get_patients(db: Session):
    return db.query(Patient).all()


def get_patient_by_id(
    db: Session,
    patient_id: int
):
    patient = (
        db.query(Patient)
        .filter(Patient.id == patient_id)
        .first()
    )

    if not patient:
        return {"message": "Patient not found"}

    return patient


def update_patient(
    db: Session,
    patient_id: int,
    patient: PatientCreate
):
    db_patient = (
        db.query(Patient)
        .filter(Patient.id == patient_id)
        .first()
    )

    if not db_patient:
        return {"message": "Patient not found"}

    db_patient.full_name = patient.full_name
    db_patient.age = patient.age
    db_patient.gender = patient.gender
    db_patient.phone = patient.phone
    db_patient.address = patient.address

    db.commit()
    db.refresh(db_patient)

    return db_patient


def delete_patient(
    db: Session,
    patient_id: int
):
    db_patient = (
        db.query(Patient)
        .filter(Patient.id == patient_id)
        .first()
    )

    if not db_patient:
        return {"message": "Patient not found"}

    db.delete(db_patient)
    db.commit()

    return {"message": "Patient deleted successfully"}