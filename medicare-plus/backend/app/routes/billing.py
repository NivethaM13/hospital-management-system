from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.bill import BillCreate

from app.crud.bill import (
    create_bill,
    get_bills,
    get_bill_by_id,
    update_bill,
    delete_bill
)

router = APIRouter()


@router.post("/bills")
def add_bill(
    bill: BillCreate,
    db: Session = Depends(get_db)
):
    return create_bill(
        db,
        bill
    )


@router.get("/bills")
def view_bills(
    db: Session = Depends(get_db)
):
    return get_bills(db)


@router.get("/bills/{bill_id}")
def view_bill(
    bill_id: int,
    db: Session = Depends(get_db)
):
    return get_bill_by_id(
        db,
        bill_id
    )


@router.put("/bills/{bill_id}")
def edit_bill(
    bill_id: int,
    bill: BillCreate,
    db: Session = Depends(get_db)
):
    return update_bill(
        db,
        bill_id,
        bill
    )


@router.delete("/bills/{bill_id}")
def remove_bill(
    bill_id: int,
    db: Session = Depends(get_db)
):
    return delete_bill(
        db,
        bill_id
    )