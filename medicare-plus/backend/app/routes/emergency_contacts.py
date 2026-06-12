from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.emergency_contact import EmergencyContactCreate

from app.crud.emergency_contact import (
    create_emergency_contact,
    get_emergency_contacts,
    get_emergency_contact_by_id,
    update_emergency_contact,
    delete_emergency_contact
)

router = APIRouter()


@router.post("/emergency-contacts")
def add_emergency_contact(
    emergency_contact: EmergencyContactCreate,
    db: Session = Depends(get_db)
):
    return create_emergency_contact(
        db,
        emergency_contact
    )


@router.get("/emergency-contacts")
def view_emergency_contacts(
    db: Session = Depends(get_db)
):
    return get_emergency_contacts(db)


@router.get("/emergency-contacts/{contact_id}")
def view_emergency_contact(
    contact_id: int,
    db: Session = Depends(get_db)
):
    return get_emergency_contact_by_id(
        db,
        contact_id
    )


@router.put("/emergency-contacts/{contact_id}")
def edit_emergency_contact(
    contact_id: int,
    emergency_contact: EmergencyContactCreate,
    db: Session = Depends(get_db)
):
    return update_emergency_contact(
        db,
        contact_id,
        emergency_contact
    )


@router.delete("/emergency-contacts/{contact_id}")
def remove_emergency_contact(
    contact_id: int,
    db: Session = Depends(get_db)
):
    return delete_emergency_contact(
        db,
        contact_id
    )