from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.review import ReviewCreate

from app.crud.review import (
    create_review,
    get_reviews,
    get_review_by_id,
    update_review,
    delete_review
)

router = APIRouter()


@router.post("/reviews")
def add_review(
    review: ReviewCreate,
    db: Session = Depends(get_db)
):
    return create_review(
        db,
        review
    )


@router.get("/reviews")
def view_reviews(
    db: Session = Depends(get_db)
):
    return get_reviews(db)


@router.get("/reviews/{review_id}")
def view_review(
    review_id: int,
    db: Session = Depends(get_db)
):
    return get_review_by_id(
        db,
        review_id
    )


@router.put("/reviews/{review_id}")
def edit_review(
    review_id: int,
    review: ReviewCreate,
    db: Session = Depends(get_db)
):
    return update_review(
        db,
        review_id,
        review
    )


@router.delete("/reviews/{review_id}")
def remove_review(
    review_id: int,
    db: Session = Depends(get_db)
):
    return delete_review(
        db,
        review_id
    )