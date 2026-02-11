export interface Question {
  id: number;
  questionText: string;
  questionType: 'SCALE' | 'SINGLE_CHOICE' | 'FREE_TEXT';
  orderIndex: number;
  options: string | null;
}

export interface CreateSessionResponse {
  sessionId: number;
  sessionToken: string;
  questions: Question[];
}

export interface AnswerDto {
  questionId: number;
  answerValue: string;
}

export interface SessionStatusResponse {
  sessionId: number;
  status: 'CREATED' | 'ANALYZING' | 'COMPLETED' | 'FAILED';
  currentStep: string | null;
}

export interface EmotionResult {
  primaryEmotion: string;
  emotionScores: string;
  intensity: number;
  summary: string;
}

export interface Recommendation {
  id: number;
  contentType: 'QUOTE' | 'VIDEO' | 'PHOTO';
  title: string;
  body: string;
  sourceUrl: string;
  thumbnailUrl: string;
  reason: string;
  rankOrder: number;
  source: string;
}

export interface SessionResultResponse {
  sessionId: number;
  status: string;
  emotionResult: EmotionResult | null;
  recommendations: Recommendation[];
}

export interface ScaleOptions {
  min: number;
  max: number;
  minLabel: string;
  maxLabel: string;
}
