import logging

from app.graph.state import WorkflowState
from app.services.spring_client import report_agent_step, search_content

logger = logging.getLogger(__name__)


async def content_fetcher(state: WorkflowState) -> WorkflowState:
    session_id = state["session_id"]

    if state.get("error"):
        return state

    try:
        await report_agent_step(session_id, "content_fetcher", "STARTED")

        primary_emotion = state["primary_emotion"]
        contents = await search_content(primary_emotion)

        await report_agent_step(session_id, "content_fetcher", "COMPLETED",
                                f"Found {len(contents)} contents for emotion: {primary_emotion}")

        return {**state, "candidate_contents": contents}
    except Exception as e:
        logger.error(f"Content fetch failed for session {session_id}: {e}")
        await report_agent_step(session_id, "content_fetcher", "FAILED", str(e))
        return {**state, "error": str(e)}
