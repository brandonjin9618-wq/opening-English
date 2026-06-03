import type { UserStats } from '@/types';

export type SoundName = 'click' | 'success' | 'soft-error' | 'complete' | 'reward';

const soundMap: Record<SoundName, string> = {
  click: '/sounds/click.mp3',
  success: '/sounds/success.mp3',
  'soft-error': '/sounds/error.mp3',
  complete: '/sounds/complete.mp3',
  reward: '/sounds/reward.mp3',
};

export function playSound(name: SoundName, enabled: UserStats['soundEnabled'] = true) {
  if (!enabled || typeof window === 'undefined') return;

  try {
    const audio = new Audio(soundMap[name]);
    audio.volume = 0.35;
    const result = audio.play();
    if (result) result.catch(() => undefined);
  } catch {
    // Missing audio files or autoplay restrictions should never break learning flow.
  }
}
