from fastapi import Request, HTTPException

from app.utils.jwt_handler import verify_token


def get_current_role(request: Request):

    authorization = request.headers.get(
        "authorization"
    )

    if not authorization:
        raise HTTPException(
            status_code=401,
            detail="Token missing"
        )

    token = authorization.replace(
        "Bearer ",
        ""
    )

    payload = verify_token(token)

    if not payload:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    return payload.get("role")