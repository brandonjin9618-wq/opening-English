export function MascotCard({ name = 'Mia', subtitle = '你的英语小伙伴' }: { name?: string; subtitle?: string }) {
  return (
    <div className="card-3d relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-white/95 to-sky-100/90 p-5">
      <div className="absolute -right-6 -top-5 h-24 w-24 rounded-full bg-pink-200/60 blur-2xl" />
      <div className="absolute -bottom-8 left-8 h-24 w-24 rounded-full bg-yellow-200/80 blur-2xl" />
      <div className="relative flex items-center gap-4">
        <div className="flex h-28 w-28 animate-floaty items-center justify-center rounded-[2rem] bg-gradient-to-br from-violet-200 via-white to-sky-200 text-6xl shadow-cartoon">
          🦊
        </div>
        <div>
          <p className="text-sm font-bold text-violet-500">3D Cartoon Tutor</p>
          <h2 className="text-3xl font-black text-slate-800">{name}</h2>
          <p className="mt-1 text-sm font-semibold text-slate-500">{subtitle}</p>
          <div className="mt-3 rounded-2xl bg-white/70 px-3 py-2 text-sm font-bold text-sky-700">☁️ 今天也要闪闪发光！</div>
        </div>
      </div>
    </div>
  );
}
