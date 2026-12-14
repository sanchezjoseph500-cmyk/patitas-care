/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7FAF9',
        surface: '#FFFFFF',
        line: '#E2E8F0',
        primary: '#0F766E',
        'primary-dark': '#0B5F58',
        'primary-light': '#14B8A6',
        accent: '#F97316',
        ink: '#0F172A',
        muted: '#475569',
        sidebar: '#0F172A',
        chart: {
          1: '#0F766E',
          2: '#F97316',
          3: '#14B8A6',
          4: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'page-fade': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(-8deg)' },
          '50%': { transform: 'translateY(-14px) rotate(5deg)' },
        },
        'soft-pulse': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        'fade-up': 'fade-up 700ms cubic-bezier(0.22, 1, 0.36, 1) both',
        'page-fade': 'page-fade 350ms ease-out both',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-slower': 'float 13s ease-in-out infinite',
        'soft-pulse': 'soft-pulse 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
