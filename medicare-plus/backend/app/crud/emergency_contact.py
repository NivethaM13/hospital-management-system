from sqlalchemy.orm import Session

from app.models.emergency_contact import EmergencyContact
from app.schemas.emergency_contact import EmergencyContactCreate


def create_emergency_contact(
    db: Session,
    emergency_contact: EmergencyContactCreate
):

    db_contact = EmergencyContact(
        patient_name=emergency_contact.patient_name,
        contact_name=emergency_contact.contact_name,
        relationship=emergency_contact.relationship,
        phone_number=emergency_contact.phone_number
    )

    db.add(db_contact)
    db.commit()
    db.refresh(db_contact)

    return db_contact


def get_emergency_contacts(db: Session):
    return db.query(EmergencyContact).all()


def get_emergency_contact_by_id(
    db: Session,
    contact_id: int
):
    contact = (
        db.query(EmergencyContact)
        .filter(EmergencyContact.id == contact_id)
        .first()
    )

    if not contact:
        return {"message": "Emergency contact not found"}

    return contact


def update_emergency_contact(
    db: Session,
    contact_id: int,
    emergency_contact: EmergencyContactCreate
):
    db_contact = (
        db.query(EmergencyContact)
        .filter(EmergencyContact.id == contact_id)
        .first()
    )

    if not db_contact:
        return {"message": "Emergency contact not found"}

    db_contact.patient_name = emergency_contact.patient_name
    db_contact.contact_name = emergency_contact.contact_name
    db_contact.relationship = emergency_contact.relationship
    db_contact.phone_number = emergency_contact.phone_number

    db.commit()
    db.refresh(db_contact)

    return db_contact


def delete_emergency_contact(
    db: Session,
    contact_id: int
):
    db_contact = (
        db.query(EmergencyContact)
        .filter(EmergencyContact.id == contact_id)
        .first()
    )

    if not db_contact:
        return {"message": "Emergency contact not found"}

    db.delete(db_contact)
    db.commit()

    return {"message": "Emergency contact deleted successfully"}