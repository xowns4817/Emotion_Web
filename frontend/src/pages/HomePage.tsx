import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center py-20 text-center">
      <div className="mb-8 text-6xl">
        <span role="img" aria-label="sparkles">&#10024;</span>
      </div>
      <h2 className="mb-4 text-3xl font-bold text-gray-800">
        지금 당신의 감정은 어떤가요?
      </h2>
      <p className="mb-8 max-w-md text-gray-600">
        간단한 설문을 통해 현재 감정 상태를 분석하고,
        당신에게 딱 맞는 콘텐츠를 추천해드립니다.
      </p>
      <button
        onClick={() => navigate('/survey')}
        className="rounded-full bg-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all hover:bg-indigo-700 hover:shadow-xl"
      >
        감정 체크 시작하기
      </button>
    </div>
  );
}
