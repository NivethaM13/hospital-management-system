from sqlalchemy.orm import Session

from app.models.prescription import Prescription
from app.schemas.prescription import PrescriptionCreate


def create_prescription(
    db: Session,
    prescription: PrescriptionCreate
):

    db_prescription = Prescription(
        patient_name=prescription.patient_name,
        doctor_name=prescription.doctor_name,
        medicine_name=prescription.medicine_name,
        dosage=prescription.dosage,
        instructions=prescription.instructions
    )

    db.add(db_prescription)
    db.commit()
    db.refresh(db_prescription)

    return db_prescription


def get_prescriptions(db: Session):
    return db.query(Prescription).all()


def get_prescription_by_id(
    db: Session,
    prescription_id: int
):
    prescription = (
        db.query(Prescription)
        .filter(Prescription.id == prescription_id)
        .first()
    )

    if not prescription:
        return {"message": "Prescription not found"}

    return prescription


def update_prescription(
    db: Session,
    prescription_id: int,
    prescription: PrescriptionCreate
):
    db_prescription = (
        db.query(Prescription)
        .filter(Prescription.id == prescription_id)
        .first()
    )

    if not db_prescription:
        return {"message": "Prescription not found"}

    db_prescription.patient_name = prescription.patient_name
    db_prescription.doctor_name = prescription.doctor_name
    db_prescription.medicine_name = prescription.medicine_name
    db_prescription.dosage = prescription.dosage
    db_prescription.instructions = prescription.instructions

    db.commit()
    db.refresh(db_prescription)

    return db_prescription


def delete_prescription(
    db: Session,
    prescription_id: int
):
    db_prescription = (
        db.query(Prescription)
        .filter(Prescription.id == prescription_id)
        .first()
    )

    if not db_prescription:
        return {"message": "Prescription not found"}

    db.delete(db_prescription)
    db.commit()

    return {"message": "Prescription deleted successfully"}