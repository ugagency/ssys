import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: '#00B4A6',
          dark: '#007A72',
        },
        dark: {
          DEFAULT: '#0A1628',
          2: '#0A2420',
        },
        darker: '#061020',
      },
      fontFamily: {
        heading: ['var(--font-syne)', 'system-ui', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'mesh-drift-a': {
          '0%, 100%': { transform: 'translate3d(-10%, -5%, 0) scale(1)' },
          '50%': { transform: 'translate3d(10%, 8%, 0) scale(1.15)' },
        },
        'mesh-drift-b': {
          '0%, 100%': { transform: 'translate3d(15%, 10%, 0) scale(1.1)' },
          '50%': { transform: 'translate3d(-8%, -12%, 0) scale(0.95)' },
        },
        'pulse-soft': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.85' },
        },
      },
      animation: {
        marquee: 'marquee 35s linear infinite',
        'mesh-a': 'mesh-drift-a 18s ease-in-out infinite',
        'mesh-b': 'mesh-drift-b 22s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
