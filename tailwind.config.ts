import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      boxShadow: {
        cartoon: '0 18px 45px rgba(98, 112, 255, 0.18)',
        button: '0 10px 0 rgba(84, 91, 180, 0.18), 0 16px 28px rgba(98, 112, 255, 0.18)',
      },
      animation: {
        floaty: 'floaty 3.2s ease-in-out infinite',
        pop: 'pop 220ms ease-out',
        sparkle: 'sparkle 900ms ease-in-out infinite alternate',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-9px)' },
        },
        pop: {
          '0%': { transform: 'scale(.96)', opacity: '.7' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        sparkle: {
          '0%': { transform: 'rotate(-8deg) scale(1)' },
          '100%': { transform: 'rotate(8deg) scale(1.08)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
