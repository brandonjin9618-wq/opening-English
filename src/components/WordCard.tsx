'use client';

import type { Word } from '@/types';
import { BigButton } from './BigButton';

export function WordCard({ word, onAnswer }: { word: Word; onAnswer: (status: Word['status']) => void }) {
  return (
    <section key={word.id} className="card-3d animate-pop rounded-[2rem] bg-white/90 p-6 text-center">
      <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-[1.7rem] bg-gradient-to-br from-sky-100 to-violet-100 text-4xl shadow-cartoon">🔤</div>
      <h1 className="text-5xl font-black tracking-tight text-slate-800">{word.word}</h1>
      <p className="mt-2 text-xl font-bold text-violet-500">{word.phonetic}</p>
      <p className="mt-4 rounded-3xl bg-yellow-100 px-4 py-3 text-2xl font-black text-amber-800">{word.meaning}</p>
      <div className="mt-5 rounded-3xl bg-sky-50 p-4 text-left">
        <p className="text-lg font-black text-slate-700">{word.example}</p>
        <p className="mt-2 text-sm font-bold text-slate-500">{word.exampleTranslation}</p>
      </div>
      <BigButton className="mt-5 w-full" tone="white" onClick={() => window.speechSynthesis?.speak(new SpeechSynthesisUtterance(word.word))}>
        🔊 发音
      </BigButton>
      <div className="mt-5 grid grid-cols-3 gap-3">
        <BigButton tone="green" sound="success" className="px-2 text-base" onClick={() => onAnswer('known')}>认识</BigButton>
        <BigButton tone="yellow" sound="soft-error" className="px-2 text-base" onClick={() => onAnswer('vague')}>模糊</BigButton>
        <BigButton tone="pink" sound="soft-error" className="px-2 text-base" onClick={() => onAnswer('unknown')}>不认识</BigButton>
      </div>
    </section>
  );
}
