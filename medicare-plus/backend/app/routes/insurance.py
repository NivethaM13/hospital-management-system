from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.insurance import InsuranceCreate

from app.crud.insurance import (
    create_insurance,
    get_insurance,
    get_insurance_by_id,
    update_insurance,
    delete_insurance
)

router = APIRouter()


@router.post("/insurance")
def add_insurance(
    insurance: InsuranceCreate,
    db: Session = Depends(get_db)
):
    return create_insurance(
        db,
        insurance
    )


@router.get("/insurance")
def view_insurance(
    db: Session = Depends(get_db)
):
    return get_insurance(db)


@router.get("/insurance/{insurance_id}")
def view_insurance_by_id(
    insurance_id: int,
    db: Session = Depends(get_db)
):
    return get_insurance_by_id(
        db,
        insurance_id
    )


@router.put("/insurance/{insurance_id}")
def edit_insurance(
    insurance_id: int,
    insurance: InsuranceCreate,
    db: Session = Depends(get_db)
):
    return update_insurance(
        db,
        insurance_id,
        insurance
    )


@router.delete("/insurance/{insurance_id}")
def remove_insurance(
    insurance_id: int,
    db: Session = Depends(get_db)
):
    return delete_insurance(
        db,
        insurance_id
    )