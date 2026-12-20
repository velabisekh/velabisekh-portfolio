import os
import resend
from html import escape
from dotenv import load_dotenv

load_dotenv()

resend.api_key = os.getenv("RESEND_API_KEY")

FROM_EMAIL = os.getenv("RESEND_FROM_EMAIL")
NOTIFICATION_EMAIL = os.getenv("NOTIFICATION_EMAIL")


def send_contact_notification(
    name: str,
    email: str,
    subject: str,
    message: str,
):
    if not resend.api_key or not FROM_EMAIL or not NOTIFICATION_EMAIL:
        raise ValueError("Email configuration is missing")

    safe_name = escape(name)
    safe_email = escape(email)
    safe_subject = escape(subject)
    safe_message = escape(message).replace("\n", "<br>")

    params = {
        "from": FROM_EMAIL,
        "to": [NOTIFICATION_EMAIL],
        "subject": f"Portfolio Contact: {safe_subject}",
        "html": f"""
            <h2>New Portfolio Contact Message</h2>
            <p><strong>Name:</strong> {safe_name}</p>
            <p><strong>Email:</strong> {safe_email}</p>
            <p><strong>Subject:</strong> {safe_subject}</p>
            <p><strong>Message:</strong></p>
            <p>{safe_message}</p>
        """,
        "reply_to": email,
    }

    return resend.Emails.send(params)