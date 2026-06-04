'use client';

import type { Sentence } from '@/types';
import { BigButton } from './BigButton';

export function SentenceCard({ sentence, onComplete }: { sentence: Sentence; onComplete: () => void }) {
  return (
    <section key={sentence.id} className="card-3d animate-pop rounded-[2rem] bg-white/90 p-6">
      <div className="mb-4 inline-flex rounded-full bg-pink-100 px-4 py-2 text-sm font-black text-pink-600">每日句子</div>
      <h1 className="text-3xl font-black leading-tight text-slate-800">{sentence.sentence}</h1>
      <p className="mt-4 rounded-3xl bg-yellow-100 px-4 py-3 text-lg font-black text-amber-800">{sentence.translation}</p>
      <div className="mt-5 rounded-3xl bg-violet-50 p-4">
        <p className="text-sm font-black text-violet-500">重点表达</p>
        <p className="mt-1 text-xl font-black text-slate-700">{sentence.keyExpression}</p>
        <p className="mt-2 text-sm font-bold text-slate-500">{sentence.explanation}</p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <BigButton tone="white" onClick={() => window.speechSynthesis?.speak(new SpeechSynthesisUtterance(sentence.sentence))}>🔊 发音</BigButton>
        <BigButton tone="purple">🎙️ 跟读</BigButton>
      </div>
      <BigButton className="mt-4 w-full" tone="green" sound="complete" onClick={onComplete}>完成本句</BigButton>
    </section>
  );
}
