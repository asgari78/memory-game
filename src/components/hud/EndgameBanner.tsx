type Props = {
  status: 'idle' | 'playing' | 'checking' | 'won' | 'lost';
  movesLeft: number;
  elapsed: number;
  onRestart: () => void;
};

export default function EndgameBanner({ status, movesLeft, elapsed, onRestart }: Props) {
  if (status !== 'won' && status !== 'lost') return null;

  const isWon = status === 'won';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className={`
          relative z-10 w-full max-w-md rounded-2xl border p-5 sm:p-6
          shadow-2xl
          ${isWon ? 'border-emerald-300/40 bg-slate-900/95' : 'border-rose-300/40 bg-slate-900/95'}
        `}
      >
        <h2 className={`text-xl sm:text-2xl font-bold ${isWon ? 'text-emerald-300' : 'text-rose-300'}`}>
          {isWon ? 'تبریک! برنده شدی 🎉' : 'تلاش مجدد 💪'}
        </h2>

        <p className="mt-3 text-sm text-slate-200">
          زمان: <span className="font-semibold">{elapsed}s</span> | حرکت باقی‌مانده:{' '}
          <span className="font-semibold">{movesLeft}</span>
        </p>

        <button
          onClick={onRestart}
          className="
            mt-5 w-full rounded-xl px-4 py-2.5 text-sm font-semibold
            bg-cyan-500/90 hover:bg-cyan-400 text-slate-950
            transition-colors
          "
        >
          شروع دوباره
        </button>
      </div>
    </div>
  );
}
