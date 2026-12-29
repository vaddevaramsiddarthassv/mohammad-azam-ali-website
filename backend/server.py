import asyncio
from contextlib import suppress
from fastapi import FastAPI, APIRouter, Query, HTTPException
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, DESCENDING, IndexModel
import os
import logging
import time
import uuid
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
from datetime import datetime, timezone
from html import escape

from emailer import OWNER_EMAIL, EMAIL_FROM_NAME, contact_alert_html, send_email

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

INDEXES: dict[str, list[IndexModel]] = {
    "contact_messages": [
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


app = FastAPI()
api_router = APIRouter(prefix="/api")

_last_send: dict[str, float] = {}


class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=5, max_length=200)
    subject: str = Field(default="", max_length=200)
    message: str = Field(min_length=1, max_length=5000)


@api_router.get("/")
async def root():
    return {"message": "Azam Ali - The Change Maker API"}


@api_router.post("/contact")
async def contact(input: ContactCreate):
    email = input.email.strip().lower()
    now = time.monotonic()
    if now - _last_send.get(email, 0) < 60:
        raise HTTPException(429, "Please wait a minute before sending another message")
    _last_send[email] = now

    doc = {
        "id": str(uuid.uuid4()),
        "name": input.name.strip(),
        "email": email,
        "subject": input.subject.strip(),
        "message": input.message.strip(),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    _ = await db.contact_messages.insert_one(dict(doc))

    html = contact_alert_html(escape(doc["name"]), escape(doc["email"]), escape(doc["subject"]), escape(doc["message"]).replace("\n", "<br>"))
    email_id = await send_email(
        to=[OWNER_EMAIL],
        subject=f"Website message from {doc['name']}",
        html=html,
        idempotency_key=f"contact-{doc['id']}",
    )
    return {"ok": True, "email_id": email_id, "brand": EMAIL_FROM_NAME}


@api_router.get("/contact/count")
async def contact_count():
    return {"count": await db.contact_messages.count_documents({})}


@api_router.get("/download/website-zip")
async def download_zip():
    path = ROOT_DIR.parent / "deliverables" / "azam-ali-the-change-maker.zip"
    if not path.exists():
        raise HTTPException(404, "Package not available")
    return FileResponse(path, media_type="application/zip", filename="azam-ali-the-change-maker.zip")


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
