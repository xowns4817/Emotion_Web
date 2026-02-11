import asyncio
import logging

from fastapi import APIRouter, BackgroundTasks

from app.schemas.models import AnalyzeRequest
from app.graph.workflow import run_workflow

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/analyze")
async def analyze(request: AnalyzeRequest, background_tasks: BackgroundTasks):
    background_tasks.add_task(run_workflow_task, request)
    return {"status": "accepted", "sessionId": request.sessionId}


async def run_workflow_task(request: AnalyzeRequest):
    try:
        await run_workflow(request)
    except Exception as e:
        logger.error(f"Workflow failed for session {request.sessionId}: {e}")
