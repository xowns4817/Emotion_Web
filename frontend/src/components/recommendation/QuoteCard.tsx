import type { Recommendation } from '../../types';

export default function QuoteCard({ rec }: { rec: Recommendation }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 p-6 shadow-sm">
      <p className="mb-3 text-lg font-medium text-gray-800 italic">"{rec.body}"</p>
      <p className="mb-2 text-sm font-semibold text-indigo-600">- {rec.title}</p>
      <p className="text-sm text-gray-500">{rec.reason}</p>
    </div>
  );
}
