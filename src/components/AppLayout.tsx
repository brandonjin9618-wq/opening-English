import { BottomNav } from './BottomNav';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative mx-auto min-h-screen max-w-md overflow-hidden px-4 pb-28 pt-5">
      <div className="pointer-events-none fixed left-1/2 top-0 -z-10 h-full w-full max-w-md -translate-x-1/2 overflow-hidden">
        <div className="absolute left-5 top-10 text-4xl opacity-60">☁️</div>
        <div className="absolute right-8 top-28 text-3xl opacity-70">✨</div>
        <div className="absolute bottom-40 left-7 text-4xl opacity-60">🌈</div>
      </div>
      {children}
      <BottomNav />
    </main>
  );
}
