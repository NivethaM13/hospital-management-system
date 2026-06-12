from fastapi import FastAPI
from app.models.doctor_slot import DoctorSlot

from fastapi.middleware.cors import CORSMiddleware
from app.routes.video_consultation import router as video_router
from app.routes.doctor_slots import router as doctor_slot_router

from app.routes.patients import router as patient_router

from app.routes.consultation_notes import (
    router as consultation_note_router
)
from app.models.consultation_note import ConsultationNote
from app.models.ai_faq import AIFAQ

from app.routes.ai_faq import router as ai_faq_router


from app.routes.billing import router as bill_router
from app.models.bill import Bill

from app.models.check_in import CheckIn

from app.routes.health import router as health_router

from app.routes.audit_logs import router as audit_log_router
from app.models.audit_log import AuditLog

from app.routes.notifications import router as notification_router
from app.models.notification import Notification

from app.routes.reviews import router as review_router
from app.models.review import Review

from app.routes.insurance import router as insurance_router
from app.models.insurance import Insurance

from app.routes.medical_records import router as medical_record_router
from app.models.medical_record import MedicalRecord

from app.routes.lab_tests import router as lab_test_router
from app.models.lab_test import LabTest

from app.models.patient import Patient
from app.database import engine, Base

from app.routes.emergency_contacts import router as emergency_contact_router
from app.models.emergency_contact import EmergencyContact

from app.routes.doctor_schedule import router as doctor_schedule_router
from app.models.doctor_schedule import DoctorSchedule

from app.routes.departments import router as department_router
from app.models.department import Department
from app.routes.check_ins import router as check_in_router

from app.routes.doctor import router as doctor_router

from app.routes.prescriptions import router as prescription_router
from app.models.prescription import Prescription

from app.routes.appointments import router as appointment_router
from app.models.appointment import Appointment

from app.routes.dashboard import router as dashboard_router

from app.routes.search import router as search_router
from app.routes.ai_assistant import router as ai_assistant_router

from app.routes.patient_discharges import (
    router as patient_discharge_router
)
from app.routes.admin_analytics import (
    router as admin_analytics_router
)

from app.models.patient_discharge import PatientDischarge
from app.models.emergency_request import EmergencyRequest

from app.routes.emergency_requests import router as emergency_request_router

from app.routes import patient_feedback

from app.models.doctor import Doctor
from app.models.user import User
from app.routes.auth import router as auth_router

from app.routes.reports import router as reports_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="MediCare Plus API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(doctor_router)
app.include_router(patient_router)
app.include_router(department_router)
app.include_router(appointment_router)
app.include_router(medical_record_router)
app.include_router(prescription_router)
app.include_router(lab_test_router)
app.include_router(bill_router)
app.include_router(insurance_router)
app.include_router(review_router)
app.include_router(doctor_schedule_router)
app.include_router(emergency_contact_router)
app.include_router(notification_router)
app.include_router(dashboard_router)
app.include_router(reports_router)
app.include_router(
    admin_analytics_router
)
app.include_router(audit_log_router)
app.include_router(search_router)
app.include_router(ai_assistant_router)
app.include_router(health_router)
app.include_router(video_router)
app.include_router(doctor_slot_router)
app.include_router(check_in_router)
app.include_router(ai_faq_router)
app.include_router(
    consultation_note_router
)
app.include_router(
    patient_discharge_router
)
app.include_router(emergency_request_router)
app.include_router(
    patient_feedback.router
)


@app.get("/")
def home():
    return {"message": "MediCare Plus API Running"}