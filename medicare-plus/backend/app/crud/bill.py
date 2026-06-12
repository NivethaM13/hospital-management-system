from sqlalchemy.orm import Session

from app.models.bill import Bill
from app.schemas.bill import BillCreate


def create_bill(
    db: Session,
    bill: BillCreate
):

    db_bill = Bill(
        patient_name=bill.patient_name,
        bill_date=bill.bill_date,
        amount=bill.amount,
        payment_status=bill.payment_status
    )

    db.add(db_bill)
    db.commit()
    db.refresh(db_bill)

    return db_bill


def get_bills(db: Session):
    return db.query(Bill).all()


def get_bill_by_id(
    db: Session,
    bill_id: int
):
    bill = (
        db.query(Bill)
        .filter(Bill.id == bill_id)
        .first()
    )

    if not bill:
        return {"message": "Bill not found"}

    return bill


def update_bill(
    db: Session,
    bill_id: int,
    bill: BillCreate
):
    db_bill = (
        db.query(Bill)
        .filter(Bill.id == bill_id)
        .first()
    )

    if not db_bill:
        return {"message": "Bill not found"}

    db_bill.patient_name = bill.patient_name
    db_bill.bill_date = bill.bill_date
    db_bill.amount = bill.amount
    db_bill.payment_status = bill.payment_status

    db.commit()
    db.refresh(db_bill)

    return db_bill


def delete_bill(
    db: Session,
    bill_id: int
):
    db_bill = (
        db.query(Bill)
        .filter(Bill.id == bill_id)
        .first()
    )

    if not db_bill:
        return {"message": "Bill not found"}

    db.delete(db_bill)
    db.commit()

    return {"message": "Bill deleted successfully"}