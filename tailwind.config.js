/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F1F5FA',
          100: '#E2EAF4',
          200: '#C6D5E8',
          300: '#9BB4D3',
          400: '#6389B4',
          500: '#3B6392',
          600: '#274A74',
          700: '#1B3A61',
          800: '#122C4F',
          900: '#0B1F3A',
          950: '#071528',
          DEFAULT: '#0B1F3A',
        },
        gold: {
          50: '#FCF8EE',
          100: '#F7EED8',
          200: '#EEDCB0',
          300: '#E3C87F',
          400: '#D6B464',
          500: '#C9A24B',
          600: '#B08A38',
          700: '#8C6C2A',
          800: '#6E5420',
          900: '#4F3C17',
          DEFAULT: '#C9A24B',
        },
        cream: {
          50: '#FEFCF8',
          100: '#FBF8F2',
          200: '#F6F0E5',
          300: '#EEE4D3',
          400: '#E4D6BE',
          DEFAULT: '#FBF8F2',
        },
      },
      fontFamily: {
        sans: ['Tajawal', 'Segoe UI', 'Tahoma', 'system-ui', 'sans-serif'],
        display: ['Tajawal', 'Segoe UI', 'Tahoma', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 70px -28px rgba(11, 31, 58, 0.24)',
        card: '0 12px 40px -22px rgba(11, 31, 58, 0.2)',
        gold: '0 16px 36px -16px rgba(201, 162, 75, 0.55)',
        insetGold: 'inset 0 1px 0 0 rgba(201, 162, 75, 0.35)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      keyframes: {
        'soft-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(37, 211, 102, 0.35)' },
          '50%': { boxShadow: '0 0 0 12px rgba(37, 211, 102, 0)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'soft-pulse': 'soft-pulse 3.5s ease-in-out infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
