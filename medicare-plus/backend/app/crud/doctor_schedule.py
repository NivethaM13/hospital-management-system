from sqlalchemy.orm import Session

from app.models.doctor_schedule import DoctorSchedule
from app.schemas.doctor_schedule import DoctorScheduleCreate


def create_doctor_schedule(
    db: Session,
    schedule: DoctorScheduleCreate
):

    db_schedule = DoctorSchedule(
        doctor_name=schedule.doctor_name,
        available_day=schedule.available_day,
        start_time=schedule.start_time,
        end_time=schedule.end_time
    )

    db.add(db_schedule)
    db.commit()
    db.refresh(db_schedule)

    return db_schedule


def get_doctor_schedules(db: Session):
    return db.query(DoctorSchedule).all()


def get_doctor_schedule_by_id(
    db: Session,
    schedule_id: int
):
    schedule = (
        db.query(DoctorSchedule)
        .filter(DoctorSchedule.id == schedule_id)
        .first()
    )

    if not schedule:
        return {"message": "Doctor schedule not found"}

    return schedule


def update_doctor_schedule(
    db: Session,
    schedule_id: int,
    schedule: DoctorScheduleCreate
):
    db_schedule = (
        db.query(DoctorSchedule)
        .filter(DoctorSchedule.id == schedule_id)
        .first()
    )

    if not db_schedule:
        return {"message": "Doctor schedule not found"}

    db_schedule.doctor_name = schedule.doctor_name
    db_schedule.available_day = schedule.available_day
    db_schedule.start_time = schedule.start_time
    db_schedule.end_time = schedule.end_time

    db.commit()
    db.refresh(db_schedule)

    return db_schedule


def delete_doctor_schedule(
    db: Session,
    schedule_id: int
):
    db_schedule = (
        db.query(DoctorSchedule)
        .filter(DoctorSchedule.id == schedule_id)
        .first()
    )

    if not db_schedule:
        return {"message": "Doctor schedule not found"}

    db.delete(db_schedule)
    db.commit()

    return {"message": "Doctor schedule deleted successfully"}