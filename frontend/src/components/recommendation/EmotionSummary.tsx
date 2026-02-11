import type { EmotionResult } from '../../types';

const EMOTION_LABELS: Record<string, { ko: string; color: string }> = {
  JOY: { ko: '기쁨', color: 'bg-yellow-400' },
  SADNESS: { ko: '슬픔', color: 'bg-blue-400' },
  ANGER: { ko: '분노', color: 'bg-red-400' },
  ANXIETY: { ko: '불안', color: 'bg-orange-400' },
  CALM: { ko: '평온', color: 'bg-green-400' },
  EXCITEMENT: { ko: '설렘', color: 'bg-pink-400' },
};

export default function EmotionSummary({ result }: { result: EmotionResult }) {
  const scores: Record<string, number> = JSON.parse(result.emotionScores);
  const primary = EMOTION_LABELS[result.primaryEmotion];

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="mb-2 text-lg font-bold text-gray-800">감정 분석 결과</h2>
      <div className="mb-4 flex items-center gap-2">
        <span className={`inline-block h-3 w-3 rounded-full ${primary?.color ?? 'bg-gray-400'}`} />
        <span className="font-semibold text-indigo-600">
          {primary?.ko ?? result.primaryEmotion}
        </span>
        <span className="text-sm text-gray-400">
          (강도: {Math.round(result.intensity * 100)}%)
        </span>
      </div>
      <p className="mb-4 text-gray-600">{result.summary}</p>
      <div className="space-y-2">
        {Object.entries(scores).map(([emotion, score]) => {
          const label = EMOTION_LABELS[emotion];
          return (
            <div key={emotion} className="flex items-center gap-2">
              <span className="w-12 text-sm text-gray-500">{label?.ko ?? emotion}</span>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full rounded-full transition-all ${label?.color ?? 'bg-gray-400'}`}
                  style={{ width: `${score * 100}%` }}
                />
              </div>
              <span className="w-10 text-right text-sm text-gray-500">{Math.round(score * 100)}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
