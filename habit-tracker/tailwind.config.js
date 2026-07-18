/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0a0a',
          900: '#121212',
          800: '#1a1a1a',
          700: '#242424',
          600: '#333333',
          500: '#4d4d4d',
          400: '#6e6e6e',
          300: '#9a9a9a',
          200: '#c7c7c7',
          100: '#e4e4e4',
          50: '#f5f5f5'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        soft: '0 1px 2px rgba(0,0,0,0.06), 0 1px 1px rgba(0,0,0,0.04)',
        card: '0 2px 8px rgba(0,0,0,0.08)',
        modal: '0 20px 60px rgba(0,0,0,0.25)'
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideUp: { '0%': { opacity: 0, transform: 'translateY(8px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        scaleIn: { '0%': { opacity: 0, transform: 'scale(0.96)' }, '100%': { opacity: 1, transform: 'scale(1)' } },
        popCheck: { '0%': { transform: 'scale(0.7)' }, '60%': { transform: 'scale(1.15)' }, '100%': { transform: 'scale(1)' } }
      },
      animation: {
        fadeIn: 'fadeIn 0.15s ease-out',
        slideUp: 'slideUp 0.2s ease-out',
        scaleIn: 'scaleIn 0.15s ease-out',
        popCheck: 'popCheck 0.2s ease-out'
      }
    }
  },
  plugins: []
}
