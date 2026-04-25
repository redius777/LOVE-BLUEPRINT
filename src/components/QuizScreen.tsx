import type { Question } from '../types';

interface Props {
  question: Question;
  currentIdx: number;
  total: number;
  onAnswer: (value: number) => void;
}

const answers = [
  { label: '非常にそう思う', value: 2 },
  { label: 'そう思う', value: 1 },
  { label: 'どちらでもない', value: 0 },
  { label: 'あまり思わない', value: -1 },
  { label: '全く思わない', value: -2 },
] as const;

export default function QuizScreen({ question, currentIdx, total, onAnswer }: Props) {
  return (
    <div className="min-h-[100dvh] flex flex-col p-6 fade-in bg-white">
      <div className="flex justify-between items-center mb-10">
        <span className="text-[10px] font-bold text-gray-300 tracking-[0.3em] uppercase">
          Phase {currentIdx + 1} / {total}
        </span>
        <div className="w-24 h-[2px] bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 transition-all duration-500"
            style={{ width: `${((currentIdx + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-10 leading-snug font-serif min-h-[5em] text-gray-800">
        {question.text}
      </h2>

      <div className="space-y-3 mt-auto mb-10">
        {answers.map((a) => (
          <button
            key={a.value}
            onClick={() => onAnswer(a.value)}
            className="w-full py-4 px-6 text-left border-2 border-gray-50 rounded-2xl font-medium btn-active hover:border-indigo-100 active:bg-gray-50 transition-all text-sm text-gray-600"
          >
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}
