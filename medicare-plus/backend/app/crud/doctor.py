from sqlalchemy.orm import Session

from app.models.doctor import Doctor
from app.schemas.doctor import DoctorCreate


def create_doctor(db: Session, doctor: DoctorCreate):

    db_doctor = Doctor(
        full_name=doctor.full_name,
        specialization=doctor.specialization,
        phone=doctor.phone,
        email=doctor.email,
        experience=doctor.experience
    )

    db.add(db_doctor)
    db.commit()
    db.refresh(db_doctor)

    return db_doctor


def get_doctors(db: Session):
    return db.query(Doctor).all()


def get_doctor_by_id(
    db: Session,
    doctor_id: int
):
    doctor = (
        db.query(Doctor)
        .filter(Doctor.id == doctor_id)
        .first()
    )

    if not doctor:
        return {"message": "Doctor not found"}

    return doctor


def update_doctor(
    db: Session,
    doctor_id: int,
    doctor: DoctorCreate
):
    db_doctor = (
        db.query(Doctor)
        .filter(Doctor.id == doctor_id)
        .first()
    )

    if not db_doctor:
        return {"message": "Doctor not found"}

    db_doctor.full_name = doctor.full_name
    db_doctor.specialization = doctor.specialization
    db_doctor.phone = doctor.phone
    db_doctor.email = doctor.email
    db_doctor.experience = doctor.experience

    db.commit()
    db.refresh(db_doctor)

    return db_doctor


def delete_doctor(
    db: Session,
    doctor_id: int
):
    db_doctor = (
        db.query(Doctor)
        .filter(Doctor.id == doctor_id)
        .first()
    )

    if not db_doctor:
        return {"message": "Doctor not found"}

    db.delete(db_doctor)
    db.commit()

    return {"message": "Doctor deleted successfully"}