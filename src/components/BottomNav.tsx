'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: '首页', icon: '🏠' },
  { href: '/vocabulary', label: '学习', icon: '📚' },
  { href: '/chat', label: '对话', icon: '💬' },
  { href: '/review', label: '复习', icon: '⭐' },
  { href: '/profile', label: '我的', icon: '👤' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="safe-bottom fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md px-3 pb-3">
      <div className="card-3d grid grid-cols-5 rounded-[2rem] bg-white/90 p-2 backdrop-blur-xl">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center rounded-3xl px-2 py-2 text-xs font-black transition ${
                active ? 'bg-gradient-to-br from-sky-200 to-violet-200 text-violet-700 shadow-cartoon' : 'text-slate-400'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
