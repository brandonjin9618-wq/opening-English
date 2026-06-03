'use client';

import { ButtonHTMLAttributes } from 'react';
import { useAppStore } from '@/store/useAppStore';
import type { SoundName } from '@/lib/soundManager';

interface BigButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: 'blue' | 'purple' | 'green' | 'yellow' | 'pink' | 'white';
  sound?: SoundName;
}

const tones = {
  blue: 'from-sky-400 to-blue-500 text-white',
  purple: 'from-violet-400 to-fuchsia-500 text-white',
  green: 'from-emerald-300 to-teal-500 text-white',
  yellow: 'from-amber-200 to-orange-300 text-amber-950',
  pink: 'from-pink-300 to-rose-400 text-white',
  white: 'from-white to-slate-50 text-slate-700',
};

export function BigButton({ children, tone = 'blue', sound = 'click', onClick, className = '', ...props }: BigButtonProps) {
  const play = useAppStore((state) => state.play);

  return (
    <button
      className={`rounded-3xl bg-gradient-to-br px-5 py-4 text-lg font-black shadow-button transition active:translate-y-1 active:shadow-cartoon ${tones[tone]} ${className}`}
      onClick={(event) => {
        play(sound);
        onClick?.(event);
      }}
      {...props}
    >
      {children}
    </button>
  );
}
