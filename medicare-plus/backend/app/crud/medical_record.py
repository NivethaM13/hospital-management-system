from sqlalchemy.orm import Session

from app.models.medical_record import MedicalRecord
from app.schemas.medical_record import MedicalRecordCreate


def create_medical_record(
    db: Session,
    medical_record: MedicalRecordCreate
):

    db_record = MedicalRecord(
        patient_name=medical_record.patient_name,
        diagnosis=medical_record.diagnosis,
        treatment=medical_record.treatment,
        doctor_name=medical_record.doctor_name,
        visit_date=medical_record.visit_date
    )

    db.add(db_record)
    db.commit()
    db.refresh(db_record)

    return db_record


def get_medical_records(db: Session):
    return db.query(MedicalRecord).all()


def get_medical_record_by_id(
    db: Session,
    record_id: int
):
    record = (
        db.query(MedicalRecord)
        .filter(MedicalRecord.id == record_id)
        .first()
    )

    if not record:
        return {"message": "Medical record not found"}

    return record


def update_medical_record(
    db: Session,
    record_id: int,
    medical_record: MedicalRecordCreate
):
    db_record = (
        db.query(MedicalRecord)
        .filter(MedicalRecord.id == record_id)
        .first()
    )

    if not db_record:
        return {"message": "Medical record not found"}

    db_record.patient_name = medical_record.patient_name
    db_record.diagnosis = medical_record.diagnosis
    db_record.treatment = medical_record.treatment
    db_record.doctor_name = medical_record.doctor_name
    db_record.visit_date = medical_record.visit_date

    db.commit()
    db.refresh(db_record)

    return db_record


def delete_medical_record(
    db: Session,
    record_id: int
):
    db_record = (
        db.query(MedicalRecord)
        .filter(MedicalRecord.id == record_id)
        .first()
    )

    if not db_record:
        return {"message": "Medical record not found"}

    db.delete(db_record)
    db.commit()

    return {"message": "Medical record deleted successfully"}