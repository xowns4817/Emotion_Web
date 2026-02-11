import httpx
import logging

from app.config import SPRING_BOOT_BASE_URL

logger = logging.getLogger(__name__)

BASE_URL = SPRING_BOOT_BASE_URL


async def report_agent_step(session_id: int, step: str, status: str, data: str = ""):
    async with httpx.AsyncClient() as client:
        await client.post(
            f"{BASE_URL}/api/v1/internal/agent-reports",
            json={"sessionId": session_id, "step": step, "status": status, "data": data},
            timeout=10.0,
        )


async def save_emotion_result(session_id: int, primary_emotion: str, emotion_scores: str,
                               intensity: float, summary: str):
    async with httpx.AsyncClient() as client:
        await client.post(
            f"{BASE_URL}/api/v1/internal/sessions/{session_id}/emotion-result",
            json={
                "primaryEmotion": primary_emotion,
                "emotionScores": emotion_scores,
                "intensity": intensity,
                "summary": summary,
            },
            timeout=10.0,
        )


async def save_recommendations(session_id: int, recommendations: list[dict]):
    async with httpx.AsyncClient() as client:
        await client.post(
            f"{BASE_URL}/api/v1/internal/sessions/{session_id}/recommendations",
            json={"recommendations": recommendations},
            timeout=10.0,
        )


async def search_content(emotion: str, content_type: str | None = None) -> list[dict]:
    params = {"emotion": emotion}
    if content_type:
        params["type"] = content_type
    async with httpx.AsyncClient() as client:
        resp = await client.get(
            f"{BASE_URL}/api/v1/internal/content/search",
            params=params,
            timeout=10.0,
        )
        return resp.json()
