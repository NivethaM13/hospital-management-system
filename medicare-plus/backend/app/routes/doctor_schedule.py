from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.doctor_schedule import DoctorScheduleCreate

from app.crud.doctor_schedule import (
    create_doctor_schedule,
    get_doctor_schedules,
    get_doctor_schedule_by_id,
    update_doctor_schedule,
    delete_doctor_schedule
)

router = APIRouter()


@router.post("/doctor-schedules")
def add_doctor_schedule(
    schedule: DoctorScheduleCreate,
    db: Session = Depends(get_db)
):
    return create_doctor_schedule(
        db,
        schedule
    )


@router.get("/doctor-schedules")
def view_doctor_schedules(
    db: Session = Depends(get_db)
):
    return get_doctor_schedules(db)


@router.get("/doctor-schedules/{schedule_id}")
def view_doctor_schedule(
    schedule_id: int,
    db: Session = Depends(get_db)
):
    return get_doctor_schedule_by_id(
        db,
        schedule_id
    )


@router.put("/doctor-schedules/{schedule_id}")
def edit_doctor_schedule(
    schedule_id: int,
    schedule: DoctorScheduleCreate,
    db: Session = Depends(get_db)
):
    return update_doctor_schedule(
        db,
        schedule_id,
        schedule
    )


@router.delete("/doctor-schedules/{schedule_id}")
def remove_doctor_schedule(
    schedule_id: int,
    db: Session = Depends(get_db)
):
    return delete_doctor_schedule(
        db,
        schedule_id
    )