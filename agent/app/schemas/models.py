from pydantic import BaseModel


class AnswerPayload(BaseModel):
    questionId: int
    questionText: str
    questionType: str
    answerValue: str


class AnalyzeRequest(BaseModel):
    sessionId: int
    answers: list[AnswerPayload]


class EmotionScore(BaseModel):
    emotion: str
    score: float


class EmotionAnalysisResult(BaseModel):
    primaryEmotion: str
    emotionScores: str  # JSON string
    intensity: float
    summary: str


class ContentItem(BaseModel):
    id: int | None = None
    contentId: int | None = None
    contentType: str
    title: str
    body: str
    sourceUrl: str = ""
    thumbnailUrl: str = ""
    targetEmotions: str = ""
    tags: str = ""
    source: str = "DB"


class RecommendationItem(BaseModel):
    contentId: int | None = None
    contentType: str
    title: str
    body: str
    sourceUrl: str = ""
    thumbnailUrl: str = ""
    reason: str = ""
    rankOrder: int = 0
    source: str = "DB"
