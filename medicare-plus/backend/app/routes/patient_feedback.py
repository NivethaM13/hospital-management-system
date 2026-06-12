from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.patient_feedback import (
    PatientFeedback
)

from app.schemas.patient_feedback import (
    PatientFeedbackCreate,
    PatientFeedbackResponse
)

router = APIRouter(
    prefix="/patient-feedback",
    tags=["Patient Feedback"]
)


@router.post(
    "/",
    response_model=PatientFeedbackResponse
)
def create_feedback(
    feedback: PatientFeedbackCreate,
    db: Session = Depends(get_db)
):
    new_feedback = PatientFeedback(
        patient_name=feedback.patient_name,
        feedback=feedback.feedback,
        rating=feedback.rating
    )

    db.add(new_feedback)
    db.commit()
    db.refresh(new_feedback)

    return new_feedback


@router.get(
    "/",
    response_model=list[
        PatientFeedbackResponse
    ]
)
def get_feedbacks(
    db: Session = Depends(get_db)
):
    return db.query(
        PatientFeedback
    ).all()


@router.put(
    "/{feedback_id}",
    response_model=PatientFeedbackResponse
)
def update_feedback(
    feedback_id: int,
    feedback_data: PatientFeedbackCreate,
    db: Session = Depends(get_db)
):

    feedback = (
        db.query(PatientFeedback)
        .filter(
            PatientFeedback.id == feedback_id
        )
        .first()
    )

    if not feedback:
        raise HTTPException(
            status_code=404,
            detail="Feedback not found"
        )

    feedback.patient_name = (
        feedback_data.patient_name
    )

    feedback.feedback = (
        feedback_data.feedback
    )

    feedback.rating = (
        feedback_data.rating
    )

    db.commit()
    db.refresh(feedback)

    return feedback


@router.delete(
    "/{feedback_id}"
)
def delete_feedback(
    feedback_id: int,
    db: Session = Depends(get_db)
):

    feedback = (
        db.query(PatientFeedback)
        .filter(
            PatientFeedback.id == feedback_id
        )
        .first()
    )

    if not feedback:
        raise HTTPException(
            status_code=404,
            detail="Feedback not found"
        )

    db.delete(feedback)
    db.commit()

    return {
        "message":
        "Feedback deleted successfully"
    }