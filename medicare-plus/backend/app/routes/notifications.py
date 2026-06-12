from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.notification import NotificationCreate

from app.crud.notification import (
    create_notification,
    get_notifications,
    get_notification_by_id,
    update_notification,
    delete_notification
)

router = APIRouter()


@router.post("/notifications")
def add_notification(
    notification: NotificationCreate,
    db: Session = Depends(get_db)
):
    return create_notification(
        db,
        notification
    )


@router.get("/notifications")
def view_notifications(
    db: Session = Depends(get_db)
):
    return get_notifications(db)


@router.get("/notifications/{notification_id}")
def view_notification(
    notification_id: int,
    db: Session = Depends(get_db)
):
    return get_notification_by_id(
        db,
        notification_id
    )


@router.put("/notifications/{notification_id}")
def edit_notification(
    notification_id: int,
    notification: NotificationCreate,
    db: Session = Depends(get_db)
):
    return update_notification(
        db,
        notification_id,
        notification
    )


@router.delete("/notifications/{notification_id}")
def remove_notification(
    notification_id: int,
    db: Session = Depends(get_db)
):
    return delete_notification(
        db,
        notification_id
    )