import asyncio
import re
import smtplib
import time
from collections import defaultdict, deque
from email.message import EmailMessage

from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field, field_validator

from ..config import settings

router = APIRouter(prefix="/contact", tags=["contact"])

EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
CONTROL_CHARS = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")
RATE_LIMIT = 5  # messages per IP address
RATE_WINDOW_SECONDS = 3600
_recent: dict[str, deque[float]] = defaultdict(deque)


class ContactMessage(BaseModel):
    name: str = Field(default="", max_length=100)
    email: str = Field(default="", max_length=254)
    subject: str = Field(min_length=3, max_length=150)
    message: str = Field(min_length=10, max_length=2000)
    # Honeypot: real users never see or fill this field; bots often do.
    website: str = Field(default="", max_length=200)

    @field_validator("name", "subject", "message", "email")
    @classmethod
    def strip_controls(cls, value: str) -> str:
        return CONTROL_CHARS.sub("", value).strip()

    @field_validator("email")
    @classmethod
    def check_email(cls, value: str) -> str:
        if value and not EMAIL_PATTERN.match(value):
            raise ValueError("Enter a valid email address, or leave it empty.")
        return value


def _check_rate_limit(client_ip: str) -> None:
    now = time.monotonic()
    timestamps = _recent[client_ip]
    while timestamps and now - timestamps[0] > RATE_WINDOW_SECONDS:
        timestamps.popleft()
    if len(timestamps) >= RATE_LIMIT:
        raise HTTPException(
            status_code=429,
            detail="You have sent several messages recently. Please try again later.",
        )
    timestamps.append(now)


def _send_email(body: ContactMessage) -> None:
    msg = EmailMessage()
    msg["Subject"] = f"[MyTNB-PD contact] {body.subject}"
    msg["From"] = settings.smtp_from or settings.smtp_username or settings.contact_to_email
    msg["To"] = settings.contact_to_email
    if body.email:
        msg["Reply-To"] = body.email
    sender = f"{body.name} <{body.email or 'no reply given'}>" if body.name else (body.email or "no reply given")
    msg.set_content(f"From: {sender}\n\n{body.message}")

    with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=20) as smtp:
        smtp.starttls()
        if settings.smtp_username and settings.smtp_password:
            smtp.login(settings.smtp_username, settings.smtp_password)
        smtp.send_message(msg)


@router.post("")
async def send_contact(body: ContactMessage, request: Request):
    if body.website:
        # Pretend success so bots get no signal.
        return {"ok": True}
    if not settings.smtp_host:
        raise HTTPException(
            status_code=503,
            detail="The contact form is not set up yet. Please try again later.",
        )
    client_ip = request.client.host if request.client else "unknown"
    _check_rate_limit(client_ip)
    try:
        await asyncio.to_thread(_send_email, body)
    except (smtplib.SMTPException, OSError) as exc:
        raise HTTPException(
            status_code=502,
            detail="Your message could not be sent right now. Please try again later.",
        ) from exc
    return {"ok": True}
