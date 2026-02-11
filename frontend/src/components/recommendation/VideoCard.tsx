import type { Recommendation } from '../../types';

export default function VideoCard({ rec }: { rec: Recommendation }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="aspect-video bg-gray-100 flex items-center justify-center">
        {rec.sourceUrl ? (
          <a
            href={rec.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 text-gray-500 hover:text-indigo-600"
          >
            <svg className="h-12 w-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span className="text-sm">영상 보기</span>
          </a>
        ) : (
          <span className="text-gray-400">영상 미리보기 없음</span>
        )}
      </div>
      <div className="p-4">
        <h3 className="mb-1 font-semibold text-gray-800">{rec.title}</h3>
        <p className="mb-2 text-sm text-gray-600">{rec.body}</p>
        <p className="text-sm text-gray-500">{rec.reason}</p>
      </div>
    </div>
  );
}
