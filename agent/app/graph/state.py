from typing import TypedDict


class AnswerPayload(TypedDict):
    questionId: int
    questionText: str
    questionType: str
    answerValue: str


class WorkflowState(TypedDict, total=False):
    session_id: int
    answers: list[AnswerPayload]
    primary_emotion: str
    emotion_scores: str  # JSON string
    intensity: float
    summary: str
    candidate_contents: list[dict]
    recommendations: list[dict]
    error: str | None
