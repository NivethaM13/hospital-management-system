from sqlalchemy.orm import Session

from app.models.lab_test import LabTest
from app.schemas.lab_test import LabTestCreate


def create_lab_test(
    db: Session,
    lab_test: LabTestCreate
):

    db_lab_test = LabTest(
        patient_name=lab_test.patient_name,
        test_name=lab_test.test_name,
        result=lab_test.result,
        status=lab_test.status,
        test_date=lab_test.test_date
    )

    db.add(db_lab_test)
    db.commit()
    db.refresh(db_lab_test)

    return db_lab_test


def get_lab_tests(db: Session):
    return db.query(LabTest).all()


def get_lab_test_by_id(
    db: Session,
    test_id: int
):
    test = (
        db.query(LabTest)
        .filter(LabTest.id == test_id)
        .first()
    )

    if not test:
        return {"message": "Lab test not found"}

    return test


def update_lab_test(
    db: Session,
    test_id: int,
    lab_test: LabTestCreate
):
    db_test = (
        db.query(LabTest)
        .filter(LabTest.id == test_id)
        .first()
    )

    if not db_test:
        return {"message": "Lab test not found"}

    db_test.patient_name = lab_test.patient_name
    db_test.test_name = lab_test.test_name
    db_test.result = lab_test.result
    db_test.status = lab_test.status
    db_test.test_date = lab_test.test_date

    db.commit()
    db.refresh(db_test)

    return db_test


def delete_lab_test(
    db: Session,
    test_id: int
):
    db_test = (
        db.query(LabTest)
        .filter(LabTest.id == test_id)
        .first()
    )

    if not db_test:
        return {"message": "Lab test not found"}

    db.delete(db_test)
    db.commit()

    return {"message": "Lab test deleted successfully"}