'use client';

import { AppLayout } from '@/components/AppLayout';
import { BigButton } from '@/components/BigButton';
import { useAppStore } from '@/store/useAppStore';
import type { UserStats } from '@/types';

const goals: UserStats['dailyGoal'][] = [5, 10, 20];
const levels: UserStats['level'][] = ['零基础', '初级', '中级', '商务', '旅游'];

export default function ProfilePage() {
  const stats = useAppStore((state) => state.stats);
  const updateGoal = useAppStore((state) => state.updateGoal);
  const updateLevel = useAppStore((state) => state.updateLevel);
  const toggleSound = useAppStore((state) => state.toggleSound);

  return (
    <AppLayout>
      <div className="mb-5">
        <p className="font-black text-emerald-500">Profile</p>
        <h1 className="text-4xl font-black text-slate-800">我的</h1>
      </div>

      <section className="card-3d rounded-[2rem] bg-white/90 p-5">
        <div className="grid grid-cols-2 gap-3">
          {[
            ['🔥', '累计学习天数', `${stats.streakDays} 天`],
            ['📚', '累计单词', `${stats.learnedWords} 个`],
            ['💬', '累计句子', `${stats.learnedSentences} 句`],
            ['🤖', 'AI 对话', `${stats.chatCount} 次`],
          ].map(([icon, label, value]) => (
            <div key={label} className="rounded-3xl bg-gradient-to-br from-sky-50 to-violet-50 p-4 text-center shadow-cartoon">
              <p className="text-3xl">{icon}</p>
              <p className="mt-1 text-xs font-black text-slate-500">{label}</p>
              <p className="text-xl font-black text-slate-800">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card-3d mt-5 rounded-[2rem] bg-white/90 p-5">
        <h2 className="text-2xl font-black text-slate-800">学习目标</h2>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {goals.map((goal) => (
            <BigButton key={goal} tone={stats.dailyGoal === goal ? 'green' : 'white'} className="px-2 text-base" onClick={() => updateGoal(goal)}>
              每天 {goal} 个
            </BigButton>
          ))}
        </div>
      </section>

      <section className="card-3d mt-5 rounded-[2rem] bg-white/90 p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-800">音效开关</h2>
            <p className="text-sm font-bold text-slate-500">按钮、奖励和完成提示音</p>
          </div>
          <button onClick={toggleSound} className={`h-14 w-24 rounded-full p-2 transition ${stats.soundEnabled ? 'bg-emerald-300' : 'bg-slate-200'}`}>
            <span className={`block h-10 w-10 rounded-full bg-white text-2xl shadow-cartoon transition ${stats.soundEnabled ? 'translate-x-10' : ''}`}>{stats.soundEnabled ? '🔊' : '🔇'}</span>
          </button>
        </div>
      </section>

      <section className="card-3d mt-5 rounded-[2rem] bg-white/90 p-5">
        <h2 className="text-2xl font-black text-slate-800">难度选择</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          {levels.map((level) => (
            <button key={level} onClick={() => updateLevel(level)} className={`rounded-full px-4 py-3 text-sm font-black shadow-cartoon ${stats.level === level ? 'bg-violet-500 text-white' : 'bg-violet-50 text-violet-700'}`}>
              {level}
            </button>
          ))}
        </div>
      </section>
    </AppLayout>
  );
}
