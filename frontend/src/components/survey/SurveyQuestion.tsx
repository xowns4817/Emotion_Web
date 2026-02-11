import type { Question, ScaleOptions } from '../../types';

interface Props {
  question: Question;
  value: string;
  onChange: (value: string) => void;
}

export default function SurveyQuestion({ question, value, onChange }: Props) {
  if (question.questionType === 'SCALE') {
    const opts: ScaleOptions = JSON.parse(question.options!);
    const numValue = value ? Number(value) : Math.round((opts.min + opts.max) / 2);
    return (
      <div>
        <h2 className="mb-6 text-lg font-semibold text-gray-800">{question.questionText}</h2>
        <div className="space-y-3">
          <input
            type="range"
            min={opts.min}
            max={opts.max}
            value={numValue}
            onChange={(e) => onChange(e.target.value)}
            className="w-full accent-indigo-600"
          />
          <div className="flex justify-between text-sm text-gray-500">
            <span>{opts.minLabel}</span>
            <span className="text-lg font-bold text-indigo-600">{numValue}</span>
            <span>{opts.maxLabel}</span>
          </div>
        </div>
      </div>
    );
  }

  if (question.questionType === 'SINGLE_CHOICE') {
    const choices: string[] = JSON.parse(question.options!);
    return (
      <div>
        <h2 className="mb-6 text-lg font-semibold text-gray-800">{question.questionText}</h2>
        <div className="space-y-3">
          {choices.map((choice) => (
            <button
              key={choice}
              onClick={() => onChange(choice)}
              className={`w-full rounded-xl border-2 px-4 py-3 text-left transition-all ${
                value === choice
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 hover:border-indigo-200 hover:bg-indigo-50/50'
              }`}
            >
              {choice}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // FREE_TEXT
  return (
    <div>
      <h2 className="mb-6 text-lg font-semibold text-gray-800">{question.questionText}</h2>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="자유롭게 적어주세요..."
        rows={5}
        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 outline-none transition-all focus:border-indigo-500"
      />
    </div>
  );
}
