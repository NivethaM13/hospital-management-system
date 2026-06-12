from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.video_consultation import VideoConsultation


def get_current_role():
    return "admin"


router = APIRouter(
    prefix="/video-consultations",
    tags=["Video Consultations"]
)


@router.get("/test")
def test_video_module():
    return {
        "message": "Video Consultation Module Working"
    }


@router.post("/create")
def create_video_consultation(
    appointment_id: int,
    doctor_id: int,
    patient_id: int,
    db: Session = Depends(get_db),
    role: str = Depends(get_current_role)
):

    if role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only admin can create consultations"
        )

    consultation = VideoConsultation(
        appointment_id=appointment_id,
        doctor_id=doctor_id,
        patient_id=patient_id,
        room_name=f"room_{appointment_id}",
        meeting_link=f"https://meet.jit.si/room_{appointment_id}",
        status="Scheduled"
    )

    db.add(consultation)
    db.commit()
    db.refresh(consultation)

    return {
        "message": "Consultation Created",
        "meeting_link": consultation.meeting_link
    }


@router.get("/")
def get_all_consultations(
    db: Session = Depends(get_db)
):
    consultations = db.query(
        VideoConsultation
    ).all()

    return consultations


@router.get("/{consultation_id}")
def get_consultation(
    consultation_id: int,
    db: Session = Depends(get_db)
):
    consultation = db.query(
        VideoConsultation
    ).filter(
        VideoConsultation.id == consultation_id
    ).first()

    if not consultation:
        raise HTTPException(
            status_code=404,
            detail="Consultation not found"
        )

    return consultation


@router.put("/{consultation_id}/status")
def update_consultation_status(
    consultation_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    consultation = db.query(
        VideoConsultation
    ).filter(
        VideoConsultation.id == consultation_id
    ).first()

    if not consultation:
        raise HTTPException(
            status_code=404,
            detail="Consultation not found"
        )

    consultation.status = status

    db.commit()
    db.refresh(consultation)

    return {
        "message": "Status Updated",
        "status": consultation.status
    }


@router.delete("/{consultation_id}")
def delete_consultation(
    consultation_id: int,
    db: Session = Depends(get_db)
):
    consultation = db.query(
        VideoConsultation
    ).filter(
        VideoConsultation.id == consultation_id
    ).first()

    if not consultation:
        raise HTTPException(
            status_code=404,
            detail="Consultation not found"
        )

    db.delete(consultation)
    db.commit()

    return {
        "message": "Consultation Deleted"
    }

