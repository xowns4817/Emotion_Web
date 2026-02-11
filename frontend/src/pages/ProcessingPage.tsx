import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSessionPolling } from '../hooks/usePolling';

const STEPS = [
  { key: 'emotion_analyzer', label: '감정 분석 중' },
  { key: 'content_fetcher', label: '콘텐츠 검색 중' },
  { key: 'content_ranker', label: '맞춤 추천 생성 중' },
];

export default function ProcessingPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const { status } = useSessionPolling(sessionId ? Number(sessionId) : null);

  useEffect(() => {
    if (status === 'COMPLETED') {
      navigate(`/results/${sessionId}`);
    }
    if (status === 'FAILED') {
      navigate('/');
    }
  }, [status, sessionId, navigate]);

  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <div className="mb-8">
        <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      </div>
      <h2 className="mb-4 text-2xl font-bold text-gray-800">감정을 분석하고 있어요</h2>
      <p className="mb-8 text-gray-500">AI가 당신에게 맞는 콘텐츠를 찾고 있습니다</p>

      <div className="space-y-4 text-left">
        {STEPS.map((step, i) => (
          <div key={step.key} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
              status === 'ANALYZING'
                ? 'animate-pulse bg-indigo-100 text-indigo-600'
                : 'bg-gray-100 text-gray-400'
            }`}>
              {i + 1}
            </div>
            <span className="text-gray-700">{step.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
