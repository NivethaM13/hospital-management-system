from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db

from app.models.patient import Patient
from app.models.doctor import Doctor

from app.models.department import Department

from app.models.appointment import Appointment
from app.models.bill import Bill
from app.models.patient_feedback import PatientFeedback

router = APIRouter(
    prefix="/admin-analytics",
    tags=["Admin Analytics"]
)


@router.get("/")
def get_admin_analytics(
    db: Session = Depends(get_db)
):
    total_appointments = (
        db.query(Appointment).count()
    )
    total_patients = (
    db.query(Patient).count()
)

    total_doctors = (
    db.query(Doctor).count()
)
    
    total_departments = (
    db.query(Department).count()
)
    total_revenue = 0

    bills = db.query(Bill).all()

    for bill in bills:
        total_revenue += bill.amount

    feedbacks = db.query(
        PatientFeedback
    ).all()

    avg_rating = 0

    if feedbacks:
        avg_rating = (
            sum(
                f.rating for f in feedbacks
            )
            / len(feedbacks)
        )
    return {
    "total_appointments":
    total_appointments,

    "total_patients":
    total_patients,

    "total_doctors":
    total_doctors,

    "total_departments":
    total_departments,

    "total_revenue":
    total_revenue,

    "patient_satisfaction":
    round(avg_rating, 2),

    "doctor_performance": {
        "total_doctors":
        total_doctors,

        "active_departments":
        total_departments,

        "average_rating":
        round(avg_rating, 2),

        "hospital_efficiency":
        "Excellent"
    },

    "revenue_insights": {
        "monthly_revenue":
        total_revenue,

        "annual_projection":
        total_revenue * 12,

        "financial_status":
        "Healthy"
    }
}