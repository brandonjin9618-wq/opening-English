'use client';

import { useState } from 'react';
import { AppLayout } from '@/components/AppLayout';
import { BigButton } from '@/components/BigButton';
import { RewardBadge } from '@/components/RewardBadge';
import { useAppStore } from '@/store/useAppStore';

export default function ReviewPage() {
  const [reward, setReward] = useState(false);
  const words = useAppStore((state) => state.words);
  const sentences = useAppStore((state) => state.sentences);
  const favorites = useAppStore((state) => state.favorites);
  const play = useAppStore((state) => state.play);
  const wrongWords = words.filter((word) => word.status === 'unknown' || word.status === 'vague');
  const wrongSentences = sentences.filter((sentence) => !sentence.completed);

  function finishReview() {
    play('reward');
    setReward(true);
    setTimeout(() => setReward(false), 2200);
  }

  return (
    <AppLayout>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="font-black text-amber-500">Review</p>
          <h1 className="text-4xl font-black text-slate-800">复习星球</h1>
        </div>
        {reward ? <RewardBadge /> : null}
      </div>

      <section className="card-3d rounded-[2rem] bg-white/90 p-5">
        <h2 className="text-2xl font-black text-slate-800">错词本</h2>
        <div className="mt-3 space-y-3">
          {wrongWords.length ? wrongWords.map((word) => (
            <button key={word.id} onClick={finishReview} className="w-full rounded-3xl bg-sky-50 p-4 text-left shadow-cartoon">
              <p className="text-xl font-black text-slate-800">{word.word} <span className="text-sm text-violet-500">{word.phonetic}</span></p>
              <p className="text-sm font-bold text-slate-500">{word.meaning}</p>
            </button>
          )) : <p className="rounded-3xl bg-emerald-50 p-4 font-bold text-emerald-700">暂时没有错词，太棒啦！</p>}
        </div>
      </section>

      <section className="card-3d mt-5 rounded-[2rem] bg-white/90 p-5">
        <h2 className="text-2xl font-black text-slate-800">错句本</h2>
        <div className="mt-3 space-y-3">
          {wrongSentences.map((sentence) => (
            <button key={sentence.id} onClick={finishReview} className="w-full rounded-3xl bg-violet-50 p-4 text-left shadow-cartoon">
              <p className="font-black text-slate-800">{sentence.sentence}</p>
              <p className="mt-1 text-sm font-bold text-slate-500">{sentence.translation}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="card-3d mt-5 rounded-[2rem] bg-white/90 p-5">
        <h2 className="text-2xl font-black text-slate-800">收藏内容</h2>
        <div className="mt-3 space-y-3">
          {favorites.map((item) => <button key={item} onClick={finishReview} className="w-full rounded-3xl bg-yellow-50 p-4 text-left font-black text-amber-800 shadow-cartoon">⭐ {item}</button>)}
        </div>
      </section>
    </AppLayout>
  );
}
