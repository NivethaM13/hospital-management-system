from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.lab_test import LabTestCreate

from app.crud.lab_test import (
    create_lab_test,
    get_lab_tests,
    get_lab_test_by_id,
    update_lab_test,
    delete_lab_test
)

router = APIRouter()


@router.post("/lab-tests")
def add_lab_test(
    lab_test: LabTestCreate,
    db: Session = Depends(get_db)
):
    return create_lab_test(
        db,
        lab_test
    )


@router.get("/lab-tests")
def view_lab_tests(
    db: Session = Depends(get_db)
):
    return get_lab_tests(db)


@router.get("/lab-tests/{test_id}")
def view_lab_test(
    test_id: int,
    db: Session = Depends(get_db)
):
    return get_lab_test_by_id(
        db,
        test_id
    )


@router.put("/lab-tests/{test_id}")
def edit_lab_test(
    test_id: int,
    lab_test: LabTestCreate,
    db: Session = Depends(get_db)
):
    return update_lab_test(
        db,
        test_id,
        lab_test
    )


@router.delete("/lab-tests/{test_id}")
def remove_lab_test(
    test_id: int,
    db: Session = Depends(get_db)
):
    return delete_lab_test(
        db,
        test_id
    )