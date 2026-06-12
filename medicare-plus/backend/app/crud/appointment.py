from sqlalchemy.orm import Session

from app.models.appointment import Appointment
from app.schemas.appointment import AppointmentCreate


def create_appointment(
    db: Session,
    appointment: AppointmentCreate
):

    db_appointment = Appointment(
        patient_name=appointment.patient_name,
        doctor_name=appointment.doctor_name,
        appointment_date=appointment.appointment_date,
        appointment_time=appointment.appointment_time,
        status=appointment.status
    )

    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)

    return db_appointment


def get_appointments(db: Session):
    return db.query(Appointment).all()


def get_appointment_by_id(
    db: Session,
    appointment_id: int
):
    appointment = (
        db.query(Appointment)
        .filter(Appointment.id == appointment_id)
        .first()
    )

    if not appointment:
        return {"message": "Appointment not found"}

    return appointment


def update_appointment(
    db: Session,
    appointment_id: int,
    appointment: AppointmentCreate
):
    db_appointment = (
        db.query(Appointment)
        .filter(Appointment.id == appointment_id)
        .first()
    )

    if not db_appointment:
        return {"message": "Appointment not found"}

    db_appointment.patient_name = appointment.patient_name
    db_appointment.doctor_name = appointment.doctor_name
    db_appointment.appointment_date = appointment.appointment_date
    db_appointment.appointment_time = appointment.appointment_time
    db_appointment.status = appointment.status

    db.commit()
    db.refresh(db_appointment)

    return db_appointment


def delete_appointment(
    db: Session,
    appointment_id: int
):
    db_appointment = (
        db.query(Appointment)
        .filter(Appointment.id == appointment_id)
        .first()
    )

    if not db_appointment:
        return {"message": "Appointment not found"}

    db.delete(db_appointment)
    db.commit()

    return {"message": "Appointment deleted successfully"}