import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1628',
          light: '#122040',
        },
        gold: {
          DEFAULT: '#C9A84C',
          dark: '#A8893D',
          light: '#E2C97A',
        },
        offwhite: '#F5F0E8',
        charcoal: '#1A1A2E',
        slate: '#6B7280',
        border: '#E5DDD0',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        heading: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
      },
      fontSize: {
        'hero-desktop': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1' }],
        'hero-mobile': ['2.25rem', { lineHeight: '1.15' }],
      },
    },
  },
  plugins: [],
}

export default config
