import type { ChatMessage, Sentence, UserStats, Word } from '@/types';

export const mockWords: Word[] = [
  {
    id: 'w1',
    word: 'adventure',
    phonetic: '/ədˈventʃər/',
    meaning: '冒险；奇遇',
    example: 'Every trip can be a small adventure.',
    exampleTranslation: '每一次旅行都可以是一场小冒险。',
    status: 'unknown',
  },
  {
    id: 'w2',
    word: 'confident',
    phonetic: '/ˈkɑːnfɪdənt/',
    meaning: '自信的',
    example: 'Mia helps me feel confident when I speak English.',
    exampleTranslation: 'Mia 帮助我说英语时更自信。',
    status: 'unknown',
  },
  {
    id: 'w3',
    word: 'practice',
    phonetic: '/ˈpræktɪs/',
    meaning: '练习',
    example: 'Ten minutes of practice every day makes a difference.',
    exampleTranslation: '每天练习十分钟会带来改变。',
    status: 'unknown',
  },
  {
    id: 'w4',
    word: 'curious',
    phonetic: '/ˈkjʊriəs/',
    meaning: '好奇的',
    example: 'Curious learners ask many questions.',
    exampleTranslation: '好奇的学习者会问很多问题。',
    status: 'unknown',
  },
  {
    id: 'w5',
    word: 'bright',
    phonetic: '/braɪt/',
    meaning: '明亮的；聪明的',
    example: 'You have a bright idea!',
    exampleTranslation: '你有一个很棒的想法！',
    status: 'unknown',
  },
];

export const mockSentences: Sentence[] = [
  {
    id: 's1',
    sentence: 'I am excited to learn something new today.',
    translation: '我很兴奋今天能学习新东西。',
    keyExpression: 'excited to + 动词原形',
    explanation: '表达“很期待、很兴奋去做某事”。',
    completed: false,
  },
  {
    id: 's2',
    sentence: 'Could you say that one more time?',
    translation: '你可以再说一遍吗？',
    keyExpression: 'Could you ...?',
    explanation: '比 Can you 更礼貌，适合日常对话。',
    completed: false,
  },
  {
    id: 's3',
    sentence: 'I want to improve my speaking skills.',
    translation: '我想提高我的口语能力。',
    keyExpression: 'improve my ... skills',
    explanation: '常用于表达提升某方面能力。',
    completed: false,
  },
];

export const initialMessages: ChatMessage[] = [
  {
    id: 'm1',
    role: 'assistant',
    content: 'Hi! I am Mia. Tell me one English sentence and I will help you say it better.',
    correction: 'Try: I want to practice English with you.',
    explanation: '今天我们先轻松聊一句英文吧。',
  },
];

export const mockStats: UserStats = {
  streakDays: 7,
  todayProgress: 42,
  learnedWords: 128,
  learnedSentences: 36,
  chatCount: 9,
  dailyGoal: 10,
  level: '初级',
  soundEnabled: true,
};
