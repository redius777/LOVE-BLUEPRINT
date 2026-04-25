interface Props {
  onStart: () => void;
}

export default function StartScreen({ onStart }: Props) {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-8 text-center fade-in bg-white">
      <div className="max-w-xs w-full">
        <h1 className="text-4xl font-serif font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 tracking-tighter leading-tight">
          LOVE
          <br />
          BLUEPRINT
        </h1>
        <div className="h-px w-12 bg-indigo-500 mx-auto mb-6" />
        <p className="text-gray-500 mb-12 text-sm tracking-widest leading-relaxed">
          あなたの深層に眠る
          <br />
          「感性の設計図」を解き明かす。
        </p>
        <button
          onClick={onStart}
          className="w-full gradient-bg text-white py-5 rounded-full font-bold shadow-xl btn-active tracking-widest"
        >
          開始する
        </button>
      </div>
    </div>
  );
}
