export function CorrectionCard({ correction, explanation }: { correction?: string; explanation?: string }) {
  if (!correction && !explanation) return null;

  return (
    <div className="mt-3 rounded-3xl bg-gradient-to-br from-yellow-50 to-pink-50 p-4 text-left shadow-cartoon">
      {correction ? <p className="text-sm font-black text-emerald-600">更自然：<span className="text-slate-800">{correction}</span></p> : null}
      {explanation ? <p className="mt-2 text-sm font-bold text-slate-600">中文解释：{explanation}</p> : null}
    </div>
  );
}
