from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Request
)

from sqlalchemy.orm import Session

from app.database import get_db
from app.models.emergency_request import EmergencyRequest

from app.schemas.emergency_request import (
    EmergencyRequestCreate,
    EmergencyRequestUpdate,
    EmergencyRequestResponse
)

from app.utils.role_checker import (
    get_current_role
)

router = APIRouter(
    prefix="/emergency-requests",
    tags=["Emergency Requests"]
)


@router.post(
    "/",
    response_model=EmergencyRequestResponse
)
def create_emergency_request(
    request: EmergencyRequestCreate,
    db: Session = Depends(get_db)
):
    emergency = EmergencyRequest(
        patient_name=request.patient_name,
        phone=request.phone,
        emergency_type=request.emergency_type,
        description=request.description
    )

    db.add(emergency)
    db.commit()
    db.refresh(emergency)

    return emergency


@router.get(
    "/",
    response_model=list[EmergencyRequestResponse]
)
def get_all_emergency_requests(
    db: Session = Depends(get_db)
):
    emergencies = db.query(
        EmergencyRequest
    ).all()

    priority_order = {
        "Critical": 1,
        "High": 2,
        "Medium": 3,
        "Low": 4
    }

    emergencies.sort(
        key=lambda x: priority_order.get(
            x.priority,
            999
        )
    )

    return emergencies


@router.get(
    "/{request_id}",
    response_model=EmergencyRequestResponse
)
def get_emergency_request(
    request_id: int,
    db: Session = Depends(get_db)
):
    emergency = (
        db.query(EmergencyRequest)
        .filter(EmergencyRequest.id == request_id)
        .first()
    )

    if not emergency:
        raise HTTPException(
            status_code=404,
            detail="Emergency request not found"
        )

    return emergency


@router.put("/{request_id}/status")
def update_emergency_status(
    request_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    emergency = (
        db.query(EmergencyRequest)
        .filter(EmergencyRequest.id == request_id)
        .first()
    )

    if not emergency:
        raise HTTPException(
            status_code=404,
            detail="Emergency request not found"
        )

    emergency.status = status

    db.commit()
    db.refresh(emergency)

    return emergency


@router.put("/{request_id}/priority")
def update_emergency_priority(
    request_id: int,
    priority: str,
    request: Request,
    db: Session = Depends(get_db)
):
    role = get_current_role(request)

    if role.lower() != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin can update priority"
        )

    emergency = (
        db.query(EmergencyRequest)
        .filter(EmergencyRequest.id == request_id)
        .first()
    )

    if not emergency:
        raise HTTPException(
            status_code=404,
            detail="Emergency request not found"
        )

    emergency.priority = priority

    db.commit()
    db.refresh(emergency)

    return emergency


@router.put(
    "/{request_id}",
    response_model=EmergencyRequestResponse
)
def update_emergency_request(
    request_id: int,
    request_data: EmergencyRequestUpdate,
    request: Request,
    db: Session = Depends(get_db)
):
    role = get_current_role(request)

    if role.lower() != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin can edit emergency requests"
        )

    emergency = (
        db.query(EmergencyRequest)
        .filter(EmergencyRequest.id == request_id)
        .first()
    )

    if not emergency:
        raise HTTPException(
            status_code=404,
            detail="Emergency request not found"
        )

    emergency.patient_name = request_data.patient_name
    emergency.phone = request_data.phone
    emergency.emergency_type = request_data.emergency_type
    emergency.description = request_data.description
    emergency.priority = request_data.priority
    emergency.status = request_data.status

    db.commit()
    db.refresh(emergency)

    return emergency


@router.delete("/{request_id}")
def delete_emergency_request(
    request_id: int,
    request: Request,
    db: Session = Depends(get_db)
):
    role = get_current_role(request)

    if role.lower() != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin can delete emergency requests"
        )

    emergency = (
        db.query(EmergencyRequest)
        .filter(EmergencyRequest.id == request_id)
        .first()
    )

    if not emergency:
        raise HTTPException(
            status_code=404,
            detail="Emergency request not found"
        )

    db.delete(emergency)
    db.commit()

    return {
        "message": "Emergency request deleted successfully"
    }