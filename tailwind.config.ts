import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0D1B2A',
          mid: '#1A2E45',
          light: '#243B55',
        },
        gold: {
          DEFAULT: '#E8A020',
          light: '#F5B942',
          dark: '#C4861A',
        },
        'off-white': '#F8FAFC',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 8px 32px rgba(232,160,32,0.25)',
        'gold-lg': '0 20px 60px rgba(232,160,32,0.3)',
        card: '0 20px 60px rgba(0,0,0,0.12)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0D1B2A 0%, #1A2E45 60%, #1a3a5c 100%)',
      },
      animation: {
        'float-slow': 'float 4s ease-in-out infinite',
        'float-fast': 'float 5s ease-in-out 0.5s infinite',
        'badge-pulse': 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
