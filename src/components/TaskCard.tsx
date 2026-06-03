import Link from 'next/link';

export function TaskCard({ icon, title, subtitle, href }: { icon: string; title: string; subtitle: string; href: string }) {
  return (
    <Link href={href} className="card-3d flex items-center gap-4 rounded-[1.6rem] bg-white/85 p-4 transition hover:-translate-y-1">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-100 to-pink-100 text-3xl shadow-cartoon">{icon}</div>
      <div>
        <h3 className="text-lg font-black text-slate-800">{title}</h3>
        <p className="text-sm font-bold text-slate-500">{subtitle}</p>
      </div>
    </Link>
  );
}
