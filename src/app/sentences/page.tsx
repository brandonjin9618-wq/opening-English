'use client';

import { AppLayout } from '@/components/AppLayout';
import { SentenceCard } from '@/components/SentenceCard';
import { useAppStore } from '@/store/useAppStore';

export default function SentencesPage() {
  const sentences = useAppStore((state) => state.sentences);
  const currentSentenceIndex = useAppStore((state) => state.currentSentenceIndex);
  const nextSentence = useAppStore((state) => state.nextSentence);
  const sentence = sentences[currentSentenceIndex];

  return (
    <AppLayout>
      <div className="mb-5">
        <p className="font-black text-pink-500">Sentences</p>
        <h1 className="text-4xl font-black text-slate-800">句子学习</h1>
        <p className="mt-2 text-sm font-bold text-slate-500">第 {currentSentenceIndex + 1} / {sentences.length} 句 · 简单跟读就好</p>
      </div>
      <SentenceCard sentence={sentence} onComplete={nextSentence} />
    </AppLayout>
  );
}
