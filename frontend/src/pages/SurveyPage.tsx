import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSurvey } from '../hooks/useSurvey';
import SurveyProgress from '../components/survey/SurveyProgress';
import SurveyQuestion from '../components/survey/SurveyQuestion';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function SurveyPage() {
  const navigate = useNavigate();
  const {
    sessionId,
    questions,
    currentIndex,
    currentQuestion,
    answers,
    isLastQuestion,
    canGoNext,
    isCreating,
    isSubmitting,
    isSubmitted,
    startSurvey,
    setAnswer,
    goNext,
    goPrev,
    submit,
  } = useSurvey();

  useEffect(() => {
    startSurvey();
  }, []);

  useEffect(() => {
    if (isSubmitted && sessionId) {
      navigate(`/processing/${sessionId}`);
    }
  }, [isSubmitted, sessionId, navigate]);

  if (isCreating || !currentQuestion) {
    return <LoadingSpinner message="설문을 준비하고 있어요..." />;
  }

  return (
    <div className="mx-auto max-w-xl">
      <SurveyProgress current={currentIndex} total={questions.length} />

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <SurveyQuestion
          question={currentQuestion}
          value={answers[currentQuestion.id] ?? ''}
          onChange={(val) => setAnswer(currentQuestion.id, val)}
        />

        <div className="mt-6 flex justify-between">
          <button
            onClick={goPrev}
            disabled={currentIndex === 0}
            className="rounded-xl px-6 py-2 text-gray-500 transition-all hover:bg-gray-100 disabled:opacity-30"
          >
            이전
          </button>

          {isLastQuestion ? (
            <button
              onClick={submit}
              disabled={!canGoNext || isSubmitting}
              className="rounded-xl bg-indigo-600 px-6 py-2 text-white transition-all hover:bg-indigo-700 disabled:opacity-50"
            >
              {isSubmitting ? '제출 중...' : '제출하기'}
            </button>
          ) : (
            <button
              onClick={goNext}
              disabled={!canGoNext}
              className="rounded-xl bg-indigo-600 px-6 py-2 text-white transition-all hover:bg-indigo-700 disabled:opacity-50"
            >
              다음
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
