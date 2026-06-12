from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Request
)

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.ai_faq import AIFAQ

from app.schemas.ai_faq import (
    AIFAQCreate,
    AIFAQResponse
)

from app.utils.role_checker import (
    get_current_role
)

router = APIRouter(
    prefix="/ai-faqs",
    tags=["AI FAQs"]
)


@router.post(
    "/",
    response_model=AIFAQResponse
)
def create_faq(
    faq: AIFAQCreate,
    request: Request,
    db: Session = Depends(get_db)
):
    role = get_current_role(request)

    if role.lower() != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin can create FAQs"
        )

    new_faq = AIFAQ(
        question=faq.question,
        answer=faq.answer
    )

    db.add(new_faq)
    db.commit()
    db.refresh(new_faq)

    return new_faq


@router.get(
    "/",
    response_model=list[AIFAQResponse]
)
def get_faqs(
    db: Session = Depends(get_db)
):
    return db.query(AIFAQ).all()


@router.put(
    "/{faq_id}",
    response_model=AIFAQResponse
)
def update_faq(
    faq_id: int,
    faq_data: AIFAQCreate,
    request: Request,
    db: Session = Depends(get_db)
):
    role = get_current_role(request)

    if role.lower() != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin can edit FAQs"
        )

    faq = (
        db.query(AIFAQ)
        .filter(AIFAQ.id == faq_id)
        .first()
    )

    if not faq:
        raise HTTPException(
            status_code=404,
            detail="FAQ not found"
        )

    faq.question = faq_data.question
    faq.answer = faq_data.answer

    db.commit()
    db.refresh(faq)

    return faq


@router.delete("/{faq_id}")
def delete_faq(
    faq_id: int,
    request: Request,
    db: Session = Depends(get_db)
):
    role = get_current_role(request)

    if role.lower() != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin can delete FAQs"
        )

    faq = (
        db.query(AIFAQ)
        .filter(AIFAQ.id == faq_id)
        .first()
    )

    if not faq:
        raise HTTPException(
            status_code=404,
            detail="FAQ not found"
        )

    db.delete(faq)
    db.commit()

    return {
        "message": "FAQ deleted successfully"
    }