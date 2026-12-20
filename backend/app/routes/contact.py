from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError

from app.database import get_db
from app.models.contact import ContactMessage
from app.schemas.contact import ContactCreate
from app.services.email_service import send_contact_notification

import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api", tags=["Contact"])


@router.post("/contact")
def submit_contact(
    contact: ContactCreate,
    db: Session = Depends(get_db),
):
    try:
        new_message = ContactMessage(
            name=contact.name,
            email=contact.email,
            subject=contact.subject,
            message=contact.message,
        )

        db.add(new_message)
        db.commit()
        db.refresh(new_message)

    except SQLAlchemyError:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Unable to save your message. Please try again later.",
        )

    try:
        send_contact_notification(
            name=contact.name,
            email=contact.email,
            subject=contact.subject,
            message=contact.message,
        )
    except Exception:
        logger.exception("Contact notification email failed")

    return {
        "success": True,
        "message": "Your message has been submitted successfully.",
        "id": new_message.id,
    }