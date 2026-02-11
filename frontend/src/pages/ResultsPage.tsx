import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getSessionResults } from '../api/client';
import EmotionSummary from '../components/recommendation/EmotionSummary';
import QuoteCard from '../components/recommendation/QuoteCard';
import VideoCard from '../components/recommendation/VideoCard';
import PhotoCard from '../components/recommendation/PhotoCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

export default function ResultsPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ['session-results', sessionId],
    queryFn: () => getSessionResults(Number(sessionId)),
    enabled: !!sessionId,
  });

  if (isLoading || !data) {
    return <LoadingSpinner message="결과를 불러오는 중..." />;
  }

  const quotes = data.recommendations.filter((r) => r.contentType === 'QUOTE');
  const videos = data.recommendations.filter((r) => r.contentType === 'VIDEO');
  const photos = data.recommendations.filter((r) => r.contentType === 'PHOTO');

  return (
    <div className="space-y-8">
      {data.emotionResult && <EmotionSummary result={data.emotionResult} />}

      {quotes.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-bold text-gray-800">추천 글귀</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {quotes.map((rec) => (
              <QuoteCard key={rec.id} rec={rec} />
            ))}
          </div>
        </section>
      )}

      {videos.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-bold text-gray-800">추천 영상</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {videos.map((rec) => (
              <VideoCard key={rec.id} rec={rec} />
            ))}
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-bold text-gray-800">추천 사진</h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {photos.map((rec) => (
              <PhotoCard key={rec.id} rec={rec} />
            ))}
          </div>
        </section>
      )}

      <div className="text-center">
        <button
          onClick={() => navigate('/')}
          className="rounded-full bg-indigo-600 px-8 py-3 font-semibold text-white shadow-lg transition-all hover:bg-indigo-700"
        >
          다시 시작하기
        </button>
      </div>
    </div>
  );
}
