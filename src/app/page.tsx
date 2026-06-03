'use client';

import { AppLayout } from '@/components/AppLayout';
import { BigButton } from '@/components/BigButton';
import { MascotCard } from '@/components/MascotCard';
import { ProgressBar } from '@/components/ProgressBar';
import { TaskCard } from '@/components/TaskCard';
import { useAppStore } from '@/store/useAppStore';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const stats = useAppStore((state) => state.stats);
  const router = useRouter();

  return (
    <AppLayout>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="font-black text-sky-500">SpeakMate</p>
          <h1 className="text-4xl font-black text-slate-800">今日学习</h1>
        </div>
        <div className="rounded-3xl bg-white/80 px-4 py-3 text-center shadow-cartoon">
          <p className="text-2xl">🔥</p>
          <p className="text-sm font-black text-slate-600">{stats.streakDays} 天</p>
        </div>
      </div>

      <MascotCard />

      <section className="card-3d mt-5 rounded-[2rem] bg-white/85 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-800">今日进度</h2>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-black text-emerald-700">{stats.todayProgress}%</span>
        </div>
        <div className="mt-3"><ProgressBar value={stats.todayProgress} /></div>
        <p className="mt-3 text-sm font-bold text-slate-500">完成小任务，点亮你的星星地图 ✨</p>
      </section>

      <div className="mt-5 space-y-3">
        <TaskCard icon="🍓" title="单词 10 个" subtitle="用大卡片轻松记忆" href="/vocabulary" />
        <TaskCard icon="🧁" title="句子 5 句" subtitle="每天积累自然表达" href="/sentences" />
        <TaskCard icon="🤖" title="AI 对话 1 次" subtitle="和 Mia 练口语纠错" href="/chat" />
      </div>

      <BigButton className="mt-6 w-full" tone="purple" onClick={() => router.push('/vocabulary')}>开始学习 🚀</BigButton>
    </AppLayout>
  );
}
