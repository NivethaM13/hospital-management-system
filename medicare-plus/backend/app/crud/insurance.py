from sqlalchemy.orm import Session

from app.models.insurance import Insurance
from app.schemas.insurance import InsuranceCreate


def create_insurance(
    db: Session,
    insurance: InsuranceCreate
):

    db_insurance = Insurance(
        patient_name=insurance.patient_name,
        provider_name=insurance.provider_name,
        policy_number=insurance.policy_number,
        coverage_amount=insurance.coverage_amount,
        status=insurance.status
    )

    db.add(db_insurance)
    db.commit()
    db.refresh(db_insurance)

    return db_insurance


def get_insurance(db: Session):
    return db.query(Insurance).all()


def get_insurance_by_id(
    db: Session,
    insurance_id: int
):
    insurance = (
        db.query(Insurance)
        .filter(Insurance.id == insurance_id)
        .first()
    )

    if not insurance:
        return {"message": "Insurance not found"}

    return insurance


def update_insurance(
    db: Session,
    insurance_id: int,
    insurance: InsuranceCreate
):
    db_insurance = (
        db.query(Insurance)
        .filter(Insurance.id == insurance_id)
        .first()
    )

    if not db_insurance:
        return {"message": "Insurance not found"}

    db_insurance.patient_name = insurance.patient_name
    db_insurance.provider_name = insurance.provider_name
    db_insurance.policy_number = insurance.policy_number
    db_insurance.coverage_amount = insurance.coverage_amount
    db_insurance.status = insurance.status

    db.commit()
    db.refresh(db_insurance)

    return db_insurance


def delete_insurance(
    db: Session,
    insurance_id: int
):
    db_insurance = (
        db.query(Insurance)
        .filter(Insurance.id == insurance_id)
        .first()
    )

    if not db_insurance:
        return {"message": "Insurance not found"}

    db.delete(db_insurance)
    db.commit()

    return {"message": "Insurance deleted successfully"}