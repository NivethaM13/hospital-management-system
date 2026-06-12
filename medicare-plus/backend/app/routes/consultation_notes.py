from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.consultation_note import ConsultationNote
from app.schemas.consultation_note import (
    ConsultationNoteCreate
)

router = APIRouter(
    prefix="/consultation-notes",
    tags=["Consultation Notes"]
)


@router.post("/create")
def create_consultation_note(
    note: ConsultationNoteCreate,
    db: Session = Depends(get_db)
):

    new_note = ConsultationNote(
        patient_id=note.patient_id,
        doctor_id=note.doctor_id,
        appointment_id=note.appointment_id,
        symptoms=note.symptoms,
        diagnosis=note.diagnosis,
        treatment_plan=note.treatment_plan,
        follow_up_date=note.follow_up_date
    )

    db.add(new_note)
    db.commit()
    db.refresh(new_note)

    return {
        "message": "Consultation Note Created",
        "note_id": new_note.id
    }


@router.get("/")
def get_all_consultation_notes(
    db: Session = Depends(get_db)
):
    return db.query(
        ConsultationNote
    ).all()


@router.put("/{note_id}")
def update_consultation_note(
    note_id: int,
    note: ConsultationNoteCreate,
    db: Session = Depends(get_db)
):
    existing_note = db.query(
        ConsultationNote
    ).filter(
        ConsultationNote.id == note_id
    ).first()

    if not existing_note:
        return {
            "message": "Note not found"
        }

    existing_note.patient_id = note.patient_id
    existing_note.doctor_id = note.doctor_id
    existing_note.appointment_id = note.appointment_id
    existing_note.symptoms = note.symptoms
    existing_note.diagnosis = note.diagnosis
    existing_note.treatment_plan = note.treatment_plan
    existing_note.follow_up_date = note.follow_up_date

    db.commit()
    db.refresh(existing_note)

    return {
        "message": "Consultation Note Updated"
    }


@router.delete("/{note_id}")
def delete_consultation_note(
    note_id: int,
    db: Session = Depends(get_db)
):
    note = db.query(
        ConsultationNote
    ).filter(
        ConsultationNote.id == note_id
    ).first()

    if not note:
        return {
            "message": "Note not found"
        }

    db.delete(note)
    db.commit()

    return {
        "message": "Consultation Note Deleted"
    }

