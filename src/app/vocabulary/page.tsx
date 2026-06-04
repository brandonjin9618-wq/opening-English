'use client';

import { AppLayout } from '@/components/AppLayout';
import { ProgressBar } from '@/components/ProgressBar';
import { WordCard } from '@/components/WordCard';
import { useAppStore } from '@/store/useAppStore';

export default function VocabularyPage() {
  const words = useAppStore((state) => state.words);
  const currentWordIndex = useAppStore((state) => state.currentWordIndex);
  const setWordStatus = useAppStore((state) => state.setWordStatus);
  const word = words[currentWordIndex];

  return (
    <AppLayout>
      <div className="mb-5">
        <p className="font-black text-violet-500">Vocabulary</p>
        <h1 className="text-4xl font-black text-slate-800">单词学习</h1>
        <div className="mt-3"><ProgressBar value={((currentWordIndex + 1) / words.length) * 100} /></div>
        <p className="mt-2 text-sm font-bold text-slate-500">第 {currentWordIndex + 1} / {words.length} 张卡片</p>
      </div>
      <WordCard word={word} onAnswer={(status) => setWordStatus(word.id, status)} />
    </AppLayout>
  );
}
