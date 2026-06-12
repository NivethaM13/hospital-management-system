from sqlalchemy.orm import Session
from app.utils.security import hash_password, verify_password

from app.models.user import User
from app.schemas.user import UserCreate

def create_user(db: Session, user: UserCreate):

    db_user = User(
        full_name=user.full_name,
        email=user.email,
        password=hash_password(user.password),
        role=user.role
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user



def login_user(db: Session, email: str, password: str):

    user = db.query(User).filter(User.email == email).first()

    if not user:
        return {"message": "User not found"}

    if not verify_password(password, user.password):
        return {"message": "Invalid password"}

    return user