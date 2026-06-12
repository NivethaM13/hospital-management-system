from sqlalchemy.orm import Session

from app.models.notification import Notification
from app.schemas.notification import NotificationCreate


def create_notification(
    db: Session,
    notification: NotificationCreate
):

    db_notification = Notification(
        recipient_name=notification.recipient_name,
        message=notification.message,
        notification_type=notification.notification_type,
        status=notification.status
    )

    db.add(db_notification)
    db.commit()
    db.refresh(db_notification)

    return db_notification


def get_notifications(db: Session):
    return db.query(Notification).all()


def get_notification_by_id(
    db: Session,
    notification_id: int
):
    notification = (
        db.query(Notification)
        .filter(Notification.id == notification_id)
        .first()
    )

    if not notification:
        return {"message": "Notification not found"}

    return notification


def update_notification(
    db: Session,
    notification_id: int,
    notification: NotificationCreate
):
    db_notification = (
        db.query(Notification)
        .filter(Notification.id == notification_id)
        .first()
    )

    if not db_notification:
        return {"message": "Notification not found"}

    db_notification.recipient_name = notification.recipient_name
    db_notification.message = notification.message
    db_notification.notification_type = notification.notification_type
    db_notification.status = notification.status

    db.commit()
    db.refresh(db_notification)

    return db_notification


def delete_notification(
    db: Session,
    notification_id: int
):
    db_notification = (
        db.query(Notification)
        .filter(Notification.id == notification_id)
        .first()
    )

    if not db_notification:
        return {"message": "Notification not found"}

    db.delete(db_notification)
    db.commit()

    return {"message": "Notification deleted successfully"}