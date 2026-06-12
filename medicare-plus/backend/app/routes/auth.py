from fastapi import APIRouter, Depends, Header
from sqlalchemy.orm import Session

from app.schemas.auth import LoginRequest
from app.schemas.user import UserCreate

from app.crud.user import login_user, create_user

from app.database import get_db

from app.utils.jwt_handler import (
    create_access_token,
    verify_token
)

router = APIRouter()


@router.post("/register")
def register(
    user: UserCreate,
    db: Session = Depends(get_db)
):
    return create_user(db, user)


@router.post("/login")
def login(
    login_data: LoginRequest,
    db: Session = Depends(get_db)
):
    user = login_user(
        db,
        login_data.email,
        login_data.password
    )

    if isinstance(user, dict):
        return user

    token = create_access_token(
        {
            "email": user.email,
            "role": user.role
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "email": user.email,
        "full_name": user.full_name,
        "role": user.role
    }


from fastapi import Request

@router.get("/profile")
async def profile(request: Request):

    authorization = request.headers.get("authorization")

    print("AUTH =", authorization)

    if not authorization:
        return {"message": "Token missing"}

    token = authorization.replace("Bearer ", "")

    payload = verify_token(token)

    if not payload:
        return {"message": "Invalid token"}

    return payload