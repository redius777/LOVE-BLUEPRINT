import type { Scores, TypeCode } from '../types';
import { typeData } from '../data/typeData';

interface Props {
  scores: Scores;
  onRestart: () => void;
}

function deriveTypeCode(scores: Scores): TypeCode {
  const d = scores.D > 0 ? 'D' : 'R';
  const i = scores.I > 0 ? 'I' : 'M';
  const v = scores.V > 0 ? 'V' : 'T';
  const s = scores.S > 0 ? 'S' : 'A';
  return `${d}${i}${v}${s}` as TypeCode;
}

export default function ResultScreen({ scores, onRestart }: Props) {
  const code = deriveTypeCode(scores);
  const result = typeData[code];

  return (
    <div className="min-h-[100dvh] flex flex-col items-center p-6 fade-in bg-white overflow-y-auto">
      <div className="max-w-md w-full py-10">
        {/* ヘッダー */}
        <div className="text-center mb-12">
          <span className="text-indigo-400 font-bold tracking-[0.5em] text-[10px] mb-4 uppercase block">
            Core Blueprint: {code}
          </span>
          <h1 className="text-3xl font-serif font-bold mb-4 text-gray-800">{result.name}</h1>
          <div className="h-px w-8 bg-gray-200 mx-auto" />
        </div>

        {/* プロファイル */}
        <div className="bg-gray-50 p-8 rounded-[2.5rem] mb-8 border border-gray-100">
          <h3 className="text-[10px] font-bold text-indigo-400 mb-4 uppercase tracking-[0.2em]">
            — Your Profile
          </h3>
          <p className="text-gray-700 leading-relaxed text-sm font-serif italic opacity-90">
            {result.desc}
          </p>
        </div>

        {/* 特性 */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-indigo-50/50 p-5 rounded-3xl">
            <h4 className="text-[10px] font-bold text-indigo-500 mb-3 uppercase tracking-wider">
              得意な形
            </h4>
            <ul className="text-[11px] text-gray-600 space-y-2">
              {result.plus.map((p) => (
                <li key={p} className="flex items-start">
                  <span className="mr-1">・</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-purple-50/50 p-5 rounded-3xl">
            <h4 className="text-[10px] font-bold text-purple-500 mb-3 uppercase tracking-wider">
              苦手な形
            </h4>
            <ul className="text-[11px] text-gray-600 space-y-2">
              {result.minus.map((m) => (
                <li key={m} className="flex items-start">
                  <span className="mr-1">・</span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ベストパートナー */}
        <div className="gradient-bg p-8 rounded-[2.5rem] mb-12 text-white shadow-xl shadow-indigo-100">
          <h3 className="text-[10px] font-bold mb-4 uppercase tracking-[0.3em] opacity-70 italic">
            — Best Partner
          </h3>
          <div className="flex items-baseline mb-4">
            <span className="text-2xl font-bold font-serif mr-3">{result.bestName}</span>
            <span className="text-[10px] font-bold tracking-widest opacity-80">{result.bestCode}</span>
          </div>
          <p className="text-[12px] leading-relaxed opacity-90 font-serif">{result.why}</p>
        </div>

        {/* フッター */}
        <div className="space-y-4 px-4">
          <button
            onClick={onRestart}
            className="w-full bg-black text-white py-5 rounded-full font-bold btn-active tracking-widest text-sm shadow-lg"
          >
            トップへ戻る
          </button>
          <div className="text-center">
            <span className="text-[10px] text-gray-300 font-bold tracking-widest uppercase">
              Love Blueprint Analysis v1.0
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
