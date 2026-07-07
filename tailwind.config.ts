import type { Config } from 'tailwindcss'
import forms from '@tailwindcss/forms'

export default {
  darkMode: ['class'],
  content: ['./src/renderer/**/*.{ts,tsx,html}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        graphite: '#10121a',
        milk: '#f7f8fb',
        aqua: '#67d8ff',
        violet: '#a78bfa'
      },
      boxShadow: {
        glass: '0 24px 80px rgba(31, 38, 135, 0.18)',
        'glass-dark': '0 24px 80px rgba(0, 0, 0, 0.28)'
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        'fade-in': 'fade-in 260ms ease-out both'
      }
    }
  },
  plugins: [forms]
} satisfies Config
