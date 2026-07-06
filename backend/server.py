from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
import uuid
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Union, Dict
from datetime import datetime, timezone
import httpx

from quiz_config import QUESTIONS, public_questions, grade


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

# MongoDB connection
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

# Optional Google Apps Script Web App URL — result mirror
SHEETS_WEBHOOK_URL = os.environ.get("SHEETS_WEBHOOK_URL", "").strip()

app = FastAPI(title="The Great H40 Challenge")
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)

# In-memory session store for anti-cheat locked answers.
# Small footprint (one dict per active player during quiz).
SESSIONS: Dict[str, Dict[int, Union[int, List[int], None]]] = {}
QUESTIONS_BY_ID = {q["id"]: q for q in QUESTIONS}


# ---------- Models ----------
TEAMS = {"Sales", "Marketing", "Spec", "Product"}


class StartResponse(BaseModel):
    session_id: str


class AnswerPayload(BaseModel):
    session_id: str
    question_id: int
    answer: Optional[Union[int, List[int]]] = None


class FinishPayload(BaseModel):
    session_id: str
    name: str = Field(min_length=1, max_length=80)
    team: str
    designation: str = Field(default="", max_length=80)
    location: str = Field(default="", max_length=80)
    competitor: str = Field(default="", max_length=80)
    oneliner: Optional[str] = Field(default="", max_length=280)


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "The Great H40 Challenge API is live"}


@api_router.get("/quiz/questions")
async def get_questions():
    """Return questions WITHOUT correct answers or explanations."""
    return {"questions": public_questions(), "max_score": 135, "timer_seconds": 30}


@api_router.post("/quiz/start", response_model=StartResponse)
async def start_quiz():
    sid = str(uuid.uuid4())
    SESSIONS[sid] = {}
    return {"session_id": sid}


@api_router.post("/quiz/answer")
async def answer(payload: AnswerPayload):
    if payload.session_id not in SESSIONS:
        raise HTTPException(status_code=400, detail="Invalid or expired session")
    q = QUESTIONS_BY_ID.get(payload.question_id)
    if not q:
        raise HTTPException(status_code=400, detail="Unknown question")

    # Lock the answer — cannot overwrite once locked
    if payload.question_id in SESSIONS[payload.session_id]:
        # Idempotent: return the same evaluation without changing stored answer
        stored = SESSIONS[payload.session_id][payload.question_id]
    else:
        stored = payload.answer
        SESSIONS[payload.session_id][payload.question_id] = stored

    # Evaluate
    is_correct = None
    if q["type"] == "poll":
        is_correct = None
    elif q["type"] == "multi":
        expected = set(q["correct"] or [])
        got = set(stored) if isinstance(stored, list) else set()
        is_correct = got == expected
    else:  # single / rapid
        is_correct = stored == q["correct"]

    return {
        "correct": is_correct,
        "correct_answer": q["correct"],
        "explanation": q["explanation"],
        "points_awarded": q["points"] if is_correct else 0,
    }


@api_router.post("/quiz/finish")
async def finish_quiz(payload: FinishPayload):
    if payload.team not in TEAMS:
        raise HTTPException(status_code=400, detail=f"Invalid team. Must be one of {sorted(TEAMS)}")
    if payload.session_id not in SESSIONS:
        raise HTTPException(status_code=400, detail="Invalid or expired session")

    name = payload.name.strip()
    if not name:
        raise HTTPException(status_code=400, detail="Name is required")

    session_answers = SESSIONS[payload.session_id]
    answers = [{"id": qid, "answer": ans} for qid, ans in session_answers.items()]
    score, correct_count, feedback = grade(answers)

    # Capture Q15 competitor poll answer as text (for a dedicated Sheet column)
    competitor = (payload.competitor or "").strip()
    if not competitor:
        q15 = QUESTIONS_BY_ID.get(15)
        q15_ans = session_answers.get(15)
        if q15 and isinstance(q15_ans, int) and 0 <= q15_ans < len(q15["options"]):
            competitor = q15["options"][q15_ans]

    now = datetime.now(timezone.utc)
    doc = {
        "_id": str(uuid.uuid4()),
        "name": name,
        "team": payload.team,
        "designation": (payload.designation or "").strip(),
        "location": (payload.location or "").strip(),
        "score": score,
        "correct": correct_count,
        "competitor": competitor,
        "oneliner": (payload.oneliner or "").strip(),
        "timestamp": now.isoformat(),
    }
    await db.results.insert_one(doc)

    # Clean up session
    SESSIONS.pop(payload.session_id, None)

    # Mirror to Google Apps Script (fire-and-forget)
    if SHEETS_WEBHOOK_URL:
        asyncio.create_task(_mirror_to_sheets({
            "name": name,
            "fullName": name,
            "team": payload.team,
            "department": payload.team,
            "designation": doc["designation"],
            "location": doc["location"],
            "score": score,
            "correct": correct_count,
            "competitor": competitor,
            "oneliner": doc["oneliner"],
            "oneLiner": doc["oneliner"],
            "timestamp": doc["timestamp"],
        }))

    return {
        "result_id": doc["_id"],
        "score": score,
        "correct": correct_count,
        "max_score": 135,
        "feedback": feedback,
        "timestamp": doc["timestamp"],
    }


class PitchPayload(BaseModel):
    result_id: str
    oneliner: str = Field(max_length=280)


@api_router.post("/quiz/pitch")
async def save_pitch(payload: PitchPayload):
    result = await db.results.find_one({"_id": payload.result_id})
    if not result:
        raise HTTPException(status_code=404, detail="Result not found")
    oneliner = (payload.oneliner or "").strip()
    await db.results.update_one(
        {"_id": payload.result_id}, {"$set": {"oneliner": oneliner}}
    )
    if SHEETS_WEBHOOK_URL:
        asyncio.create_task(_mirror_to_sheets({
            "name": result["name"],
            "fullName": result["name"],
            "team": result["team"],
            "department": result["team"],
            "designation": result.get("designation", ""),
            "location": result.get("location", ""),
            "score": result["score"],
            "correct": result["correct"],
            "oneliner": oneliner,
            "oneLiner": oneliner,
            "timestamp": result["timestamp"],
            "pitch_update": True,
        }))
    return {"ok": True}


@api_router.get("/leaderboard")
async def leaderboard():
    cursor = db.results.find({}, {"_id": 0}).sort([("score", -1), ("timestamp", 1)]).limit(10)
    rows = await cursor.to_list(length=10)
    return {"leaderboard": rows}


async def _mirror_to_sheets(record: dict):
    try:
        async with httpx.AsyncClient(timeout=8.0, follow_redirects=True) as http:
            resp = await http.post(SHEETS_WEBHOOK_URL, json=record)
            logger.info(f"Sheets mirror status={resp.status_code}")
    except Exception as e:
        logger.warning(f"Sheets mirror failed: {e}")


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
