'use client';

import { create } from 'zustand';
import { initialMessages, mockSentences, mockStats, mockWords } from '@/data/mockData';
import { playSound, type SoundName } from '@/lib/soundManager';
import type { ChatMessage, Sentence, UserStats, Word, WordStatus } from '@/types';

interface AppState {
  words: Word[];
  currentWordIndex: number;
  sentences: Sentence[];
  currentSentenceIndex: number;
  messages: ChatMessage[];
  stats: UserStats;
  favorites: string[];
  setWordStatus: (id: string, status: WordStatus) => void;
  nextSentence: () => void;
  sendMessage: (content: string) => void;
  updateGoal: (goal: UserStats['dailyGoal']) => void;
  updateLevel: (level: UserStats['level']) => void;
  toggleSound: () => void;
  play: (name: SoundName) => void;
  addFavorite: (content: string) => void;
}

function buildMockReply(content: string): ChatMessage {
  const normalized = content.trim();
  const correction = normalized.toLowerCase().includes('travel')
    ? 'I love traveling.'
    : normalized.length > 0
      ? `${normalized.replace(/\.$/, '')}. It sounds great!`
      : 'I want to practice English.';

  return {
    id: crypto.randomUUID(),
    role: 'assistant',
    content: `Nice try! Mia says: ${correction}`,
    correction,
    explanation: normalized.toLowerCase().includes('like traveling')
      ? '“love” 比 “like” 语气更强，表达你对旅行更有热情，听起来更自然。'
      : '我帮你保留原意，并让句子更完整、更适合日常口语。真实 AI 接口可在 /api/chat 接入。',
  };
}

export const useAppStore = create<AppState>((set, get) => ({
  words: mockWords,
  currentWordIndex: 0,
  sentences: mockSentences,
  currentSentenceIndex: 0,
  messages: initialMessages,
  stats: mockStats,
  favorites: ['Could you say that one more time?', 'I am excited to learn something new today.'],
  setWordStatus: (id, status) => {
    const state = get();
    state.play(status === 'known' ? 'success' : 'soft-error');
    set((current) => ({
      words: current.words.map((word) => (word.id === id ? { ...word, status } : word)),
      currentWordIndex: (current.currentWordIndex + 1) % current.words.length,
      stats: {
        ...current.stats,
        learnedWords: status === 'known' ? current.stats.learnedWords + 1 : current.stats.learnedWords,
        todayProgress: Math.min(100, current.stats.todayProgress + 5),
      },
    }));
  },
  nextSentence: () => {
    get().play('complete');
    set((current) => ({
      sentences: current.sentences.map((sentence, index) =>
        index === current.currentSentenceIndex ? { ...sentence, completed: true } : sentence,
      ),
      currentSentenceIndex: (current.currentSentenceIndex + 1) % current.sentences.length,
      stats: {
        ...current.stats,
        learnedSentences: current.stats.learnedSentences + 1,
        todayProgress: Math.min(100, current.stats.todayProgress + 8),
      },
    }));
  },
  sendMessage: (content) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    get().play('click');
    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: trimmed };
    const assistantMessage = buildMockReply(trimmed);
    set((current) => ({
      messages: [...current.messages, userMessage, assistantMessage],
      stats: { ...current.stats, chatCount: current.stats.chatCount + 1, todayProgress: Math.min(100, current.stats.todayProgress + 10) },
    }));
  },
  updateGoal: (dailyGoal) => set((current) => ({ stats: { ...current.stats, dailyGoal } })),
  updateLevel: (level) => set((current) => ({ stats: { ...current.stats, level } })),
  toggleSound: () => set((current) => ({ stats: { ...current.stats, soundEnabled: !current.stats.soundEnabled } })),
  play: (name) => playSound(name, get().stats.soundEnabled),
  addFavorite: (content) => set((current) => ({ favorites: Array.from(new Set([...current.favorites, content])) })),
}));
