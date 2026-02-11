import logging

from langgraph.graph import StateGraph, END

from app.graph.state import WorkflowState
from app.graph.nodes.emotion_analyzer import emotion_analyzer
from app.graph.nodes.content_fetcher import content_fetcher
from app.graph.nodes.content_ranker import content_ranker
from app.schemas.models import AnalyzeRequest

logger = logging.getLogger(__name__)


def should_continue(state: WorkflowState) -> str:
    if state.get("error"):
        return END
    return "continue"


def build_graph() -> StateGraph:
    graph = StateGraph(WorkflowState)

    graph.add_node("emotion_analyzer", emotion_analyzer)
    graph.add_node("content_fetcher", content_fetcher)
    graph.add_node("content_ranker", content_ranker)

    graph.set_entry_point("emotion_analyzer")

    graph.add_conditional_edges(
        "emotion_analyzer",
        should_continue,
        {"continue": "content_fetcher", END: END},
    )
    graph.add_conditional_edges(
        "content_fetcher",
        should_continue,
        {"continue": "content_ranker", END: END},
    )
    graph.add_edge("content_ranker", END)

    return graph.compile()


_compiled_graph = None


def get_graph():
    global _compiled_graph
    if _compiled_graph is None:
        _compiled_graph = build_graph()
    return _compiled_graph


async def run_workflow(request: AnalyzeRequest):
    graph = get_graph()

    initial_state: WorkflowState = {
        "session_id": request.sessionId,
        "answers": [a.model_dump() for a in request.answers],
    }

    result = await graph.ainvoke(initial_state)
    logger.info(f"Workflow completed for session {request.sessionId}")
    return result
