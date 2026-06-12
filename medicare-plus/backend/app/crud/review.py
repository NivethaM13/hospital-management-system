from sqlalchemy.orm import Session

from app.models.review import Review
from app.schemas.review import ReviewCreate


def create_review(
    db: Session,
    review: ReviewCreate
):

    db_review = Review(
        patient_name=review.patient_name,
        doctor_name=review.doctor_name,
        rating=review.rating,
        comment=review.comment
    )

    db.add(db_review)
    db.commit()
    db.refresh(db_review)

    return db_review


def get_reviews(db: Session):
    return db.query(Review).all()


def get_review_by_id(
    db: Session,
    review_id: int
):
    review = (
        db.query(Review)
        .filter(Review.id == review_id)
        .first()
    )

    if not review:
        return {"message": "Review not found"}

    return review


def update_review(
    db: Session,
    review_id: int,
    review: ReviewCreate
):
    db_review = (
        db.query(Review)
        .filter(Review.id == review_id)
        .first()
    )

    if not db_review:
        return {"message": "Review not found"}

    db_review.patient_name = review.patient_name
    db_review.doctor_name = review.doctor_name
    db_review.rating = review.rating
    db_review.comment = review.comment

    db.commit()
    db.refresh(db_review)

    return db_review


def delete_review(
    db: Session,
    review_id: int
):
    db_review = (
        db.query(Review)
        .filter(Review.id == review_id)
        .first()
    )

    if not db_review:
        return {"message": "Review not found"}

    db.delete(db_review)
    db.commit()

    return {"message": "Review deleted successfully"}