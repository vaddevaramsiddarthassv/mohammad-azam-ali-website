import logging
import os

import httpx
from fastapi import HTTPException

from email_guard import _assert_safe_email

logger = logging.getLogger(__name__)
EMAIL_BASE = (os.environ.get("INTEGRATION_PROXY_URL") or "").strip() or "https://integrations.emergentagent.com"
EMAIL_FROM_NAME = "Azam Ali - The Change Maker"
OWNER_EMAIL = "azam1991mohammad@gmail.com"
BILLING_CODES = ("insufficient_credits", "integration_disabled", "daily_limit_reached")


async def send_email(*, to: list[str], subject: str, html: str, idempotency_key: str | None = None) -> str:
    """Send one email; `html` comes from a server-side template (G4). Returns the provider id."""
    _assert_safe_email(subject, html)
    key = os.environ.get("EMERGENT_EMAIL_KEY")
    if not key:
        raise HTTPException(503, "Email is not configured yet")
    payload = {"to": to, "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if idempotency_key:
        payload["idempotency_key"] = idempotency_key
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(f"{EMAIL_BASE.rstrip('/')}/api/v1/email/send",
                                 headers={"X-Email-Key": key}, json=payload)
    if resp.status_code == 202:
        return resp.json().get("id", "")
    try:
        err = resp.json()
    except ValueError:
        err = {}
    if err.get("code") in BILLING_CODES:
        logger.warning("Email paused: %s: %s", err.get("code"), err.get("message", ""))
        raise HTTPException(503, "Email is temporarily unavailable")
    if resp.status_code == 422:
        logger.warning("Email rejected: %s", err.get("error") or resp.text[:200])
        raise HTTPException(422, "This email could not be sent")
    if resp.status_code == 429:
        raise HTTPException(429, "Too many emails, try again in a few minutes")
    logger.error("Email send failed: %s %s", resp.status_code, resp.text[:200])
    raise HTTPException(502, "Failed to send email")


def contact_alert_html(name: str, email: str, subject: str, message: str) -> str:
    return (
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b1220;padding:32px 12px;">'
        '<tr><td align="center"><table role="presentation" width="600" cellpadding="0" cellspacing="0" '
        'style="background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,sans-serif;">'
        '<tr><td style="background:#111827;padding:20px 28px;color:#f59e0b;font-size:13px;letter-spacing:2px;">'
        'AZAM ALI - THE CHANGE MAKER</td></tr>'
        '<tr><td style="padding:28px;">'
        f'<p style="margin:0 0 6px;font-size:18px;font-weight:bold;color:#111827;">New website message</p>'
        f'<p style="margin:0 0 16px;font-size:13px;color:#6b7280;">Sent from the contact form on mohammadazamali.com</p>'
        f'<p style="margin:0 0 4px;font-size:13px;color:#374151;"><strong>From:</strong> {name}</p>'
        f'<p style="margin:0 0 4px;font-size:13px;color:#374151;"><strong>Email:</strong> {email}</p>'
        f'<p style="margin:0 0 14px;font-size:13px;color:#374151;"><strong>Subject:</strong> {subject or "(none)"}</p>'
        f'<div style="background:#f3f4f6;border-radius:8px;padding:16px;font-size:14px;color:#111827;line-height:1.6;">{message}</div>'
        '</td></tr>'
        '<tr><td style="padding:14px 28px;background:#f9fafb;font-size:11px;color:#9ca3af;">'
        'You are receiving this because a visitor sent a message through your official website contact form. '
        'We never ask for your password or card details by email.</td></tr>'
        '</table></td></tr></table>'
    )
