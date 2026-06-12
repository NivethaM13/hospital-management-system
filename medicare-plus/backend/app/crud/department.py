from sqlalchemy.orm import Session

from app.models.department import Department
from app.schemas.department import DepartmentCreate


def create_department(
    db: Session,
    department: DepartmentCreate
):

    db_department = Department(
        name=department.name,
        description=department.description
    )

    db.add(db_department)
    db.commit()
    db.refresh(db_department)

    return db_department


def get_departments(db: Session):
    return db.query(Department).all()


def get_department_by_id(
    db: Session,
    department_id: int
):
    department = (
        db.query(Department)
        .filter(Department.id == department_id)
        .first()
    )

    if not department:
        return {"message": "Department not found"}

    return department


def update_department(
    db: Session,
    department_id: int,
    department: DepartmentCreate
):
    db_department = (
        db.query(Department)
        .filter(Department.id == department_id)
        .first()
    )

    if not db_department:
        return {"message": "Department not found"}

    db_department.name = department.name
    db_department.description = department.description

    db.commit()
    db.refresh(db_department)

    return db_department


def delete_department(
    db: Session,
    department_id: int
):
    db_department = (
        db.query(Department)
        .filter(Department.id == department_id)
        .first()
    )

    if not db_department:
        return {"message": "Department not found"}

    db.delete(db_department)
    db.commit()

    return {"message": "Department deleted successfully"}