from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.department import DepartmentCreate

from app.crud.department import (
    create_department,
    get_departments,
    get_department_by_id,
    update_department,
    delete_department
)

router = APIRouter()


@router.post("/departments")
def add_department(
    department: DepartmentCreate,
    db: Session = Depends(get_db)
):
    return create_department(db, department)


@router.get("/departments")
def view_departments(
    db: Session = Depends(get_db)
):
    return get_departments(db)


@router.get("/departments/{department_id}")
def view_department(
    department_id: int,
    db: Session = Depends(get_db)
):
    return get_department_by_id(
        db,
        department_id
    )


@router.put("/departments/{department_id}")
def edit_department(
    department_id: int,
    department: DepartmentCreate,
    db: Session = Depends(get_db)
):
    return update_department(
        db,
        department_id,
        department
    )


@router.delete("/departments/{department_id}")
def remove_department(
    department_id: int,
    db: Session = Depends(get_db)
):
    return delete_department(
        db,
        department_id
    )