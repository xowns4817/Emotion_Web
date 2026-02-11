import json
import logging

from langchain_core.messages import HumanMessage, SystemMessage

from app.graph.state import WorkflowState
from app.services.llm_service import get_llm
from app.services.spring_client import report_agent_step, save_emotion_result

logger = logging.getLogger(__name__)

SYSTEM_PROMPT = """당신은 감정 분석 전문가입니다. 사용자의 설문 응답을 분석하여 감정 상태를 파악합니다.

다음 6가지 감정 카테고리로 분석해주세요:
- JOY (기쁨): 행복하고 즐거운 감정
- SADNESS (슬픔): 우울하고 슬픈 감정
- ANGER (분노): 화가 나고 짜증나는 감정
- ANXIETY (불안): 걱정되고 불안한 감정
- CALM (평온): 차분하고 편안한 감정
- EXCITEMENT (설렘): 기대되고 두근거리는 감정

반드시 다음 JSON 형식으로만 응답해주세요 (다른 텍스트 없이):
{
  "primaryEmotion": "가장 강한 감정 (JOY/SADNESS/ANGER/ANXIETY/CALM/EXCITEMENT 중 하나)",
  "emotionScores": {
    "JOY": 0.0,
    "SADNESS": 0.0,
    "ANGER": 0.0,
    "ANXIETY": 0.0,
    "CALM": 0.0,
    "EXCITEMENT": 0.0
  },
  "intensity": 0.0,
  "summary": "한국어로 된 감정 분석 요약 (2-3문장)"
}

각 감정 점수는 0.0~1.0 사이의 값이며, 모든 점수의 합은 1.0이어야 합니다.
intensity는 전체 감정의 강도로 0.0~1.0 사이의 값입니다."""


async def emotion_analyzer(state: WorkflowState) -> WorkflowState:
    session_id = state["session_id"]

    try:
        await report_agent_step(session_id, "emotion_analyzer", "STARTED")

        answers_text = "\n".join(
            f"Q: {a['questionText']}\nA: {a['answerValue']}"
            for a in state["answers"]
        )

        llm = get_llm()
        response = await llm.ainvoke([
            SystemMessage(content=SYSTEM_PROMPT),
            HumanMessage(content=f"다음 설문 응답을 분석해주세요:\n\n{answers_text}"),
        ])

        result = json.loads(response.content)

        primary_emotion = result["primaryEmotion"]
        emotion_scores = json.dumps(result["emotionScores"], ensure_ascii=False)
        intensity = result["intensity"]
        summary = result["summary"]

        await save_emotion_result(session_id, primary_emotion, emotion_scores, intensity, summary)
        await report_agent_step(session_id, "emotion_analyzer", "COMPLETED", json.dumps(result, ensure_ascii=False))

        return {
            **state,
            "primary_emotion": primary_emotion,
            "emotion_scores": emotion_scores,
            "intensity": intensity,
            "summary": summary,
        }
    except Exception as e:
        logger.error(f"Emotion analysis failed for session {session_id}: {e}")
        await report_agent_step(session_id, "emotion_analyzer", "FAILED", str(e))
        return {**state, "error": str(e)}
