import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        surface: '#121212',
        textPrimary: '#EDEDED',
        textSecondary: '#888888',
        accentGlow: '#00D1FF',
        accentSecondary: '#FFFFFF',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        serif: ['var(--font-serif)'],
        mono: ['var(--font-mono)'],
      },
      dropShadow: {
        glow: '0 0 20px rgba(0, 209, 255, 0.35)',
      },
      backgroundImage: {
        'grid': 'linear-gradient(#121212 1px, transparent 1px), linear-gradient(90deg, #121212 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '30px 30px',
      },
    },
  },
  plugins: [],
}
export default config
