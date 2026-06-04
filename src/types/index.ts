export type WordStatus = 'unknown' | 'vague' | 'known';

export interface Word {
  id: string;
  word: string;
  phonetic: string;
  meaning: string;
  example: string;
  exampleTranslation: string;
  status: WordStatus;
}

export interface Sentence {
  id: string;
  sentence: string;
  translation: string;
  keyExpression: string;
  explanation: string;
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  correction?: string;
  explanation?: string;
}

export interface UserStats {
  streakDays: number;
  todayProgress: number;
  learnedWords: number;
  learnedSentences: number;
  chatCount: number;
  dailyGoal: 5 | 10 | 20;
  level: '零基础' | '初级' | '中级' | '商务' | '旅游';
  soundEnabled: boolean;
}
