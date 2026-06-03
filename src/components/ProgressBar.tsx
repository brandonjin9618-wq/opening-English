export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-4 overflow-hidden rounded-full bg-white/70 shadow-inner">
      <div
        className="h-full rounded-full bg-gradient-to-r from-emerald-300 via-sky-400 to-violet-400 transition-all duration-500"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
