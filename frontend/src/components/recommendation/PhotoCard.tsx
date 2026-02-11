import type { Recommendation } from '../../types';

export default function PhotoCard({ rec }: { rec: Recommendation }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="aspect-[4/3] bg-gray-100 flex items-center justify-center">
        {rec.thumbnailUrl ? (
          <img
            src={rec.thumbnailUrl}
            alt={rec.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
            </svg>
            <span className="text-sm">{rec.title}</span>
          </div>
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
