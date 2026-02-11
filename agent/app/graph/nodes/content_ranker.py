import json
import logging

from langchain_core.messages import HumanMessage, SystemMessage

from app.graph.state import WorkflowState
from app.services.llm_service import get_llm
from app.services.spring_client import report_agent_step, save_recommendations

logger = logging.getLogger(__name__)

SYSTEM_PROMPT = """당신은 감정 기반 콘텐츠 큐레이터입니다. 사용자의 감정 분석 결과를 바탕으로
후보 콘텐츠 중에서 가장 적합한 것들을 선택하고 순위를 매겨주세요.

각 콘텐츠 유형별로 최소 1개씩, 총 5~8개를 추천해주세요.
각 추천에 대해 왜 이 콘텐츠가 현재 감정 상태에 도움이 되는지 한국어로 설명해주세요.

반드시 다음 JSON 형식으로만 응답해주세요 (다른 텍스트 없이):
{
  "recommendations": [
    {
      "contentId": 콘텐츠ID(숫자) 또는 null,
      "contentType": "QUOTE/VIDEO/PHOTO",
      "title": "제목",
      "body": "내용",
      "sourceUrl": "URL 또는 빈 문자열",
      "thumbnailUrl": "URL 또는 빈 문자열",
      "reason": "추천 이유 (한국어)",
      "rankOrder": 순위(1부터),
      "source": "DB"
    }
  ]
}"""


async def content_ranker(state: WorkflowState) -> WorkflowState:
    session_id = state["session_id"]

    if state.get("error"):
        return state

    try:
        await report_agent_step(session_id, "content_ranker", "STARTED")

        candidates = state.get("candidate_contents", [])
        emotion_summary = state.get("summary", "")
        primary_emotion = state.get("primary_emotion", "")

        candidates_text = json.dumps(candidates, ensure_ascii=False, indent=2)

        llm = get_llm()
        response = await llm.ainvoke([
            SystemMessage(content=SYSTEM_PROMPT),
            HumanMessage(content=f"""사용자 감정 분석 결과:
- 주요 감정: {primary_emotion}
- 감정 요약: {emotion_summary}

후보 콘텐츠 목록:
{candidates_text}

위 후보 중에서 사용자에게 가장 적합한 콘텐츠를 선택하고 순위를 매겨주세요."""),
        ])

        result = json.loads(response.content)
        recommendations = result["recommendations"]

        await save_recommendations(session_id, recommendations)
        await report_agent_step(session_id, "content_ranker", "COMPLETED",
                                f"Ranked {len(recommendations)} recommendations")

        return {**state, "recommendations": recommendations}
    except Exception as e:
        logger.error(f"Content ranking failed for session {session_id}: {e}")
        await report_agent_step(session_id, "content_ranker", "FAILED", str(e))
        return {**state, "error": str(e)}
