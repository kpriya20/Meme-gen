/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#edeafc',
          100: '#d4cffb',
          200: '#aba0f4',
          300: '#826fee',
          400: '#5c45eb',
          500: '#4F35FF', // Premium Primary Indigo
          600: '#3D25DE',
          700: '#2E18C2',
          800: '#2210A1',
          900: '#17097A',
          950: '#0B024A',
        },
        chartreuse: {
          50: '#fcffe6',
          100: '#f7ffcc',
          200: '#edff99',
          300: '#ddff66',
          400: '#cbff33',
          500: '#CAFF00', // Premium Accent
          600: '#a3d100',
          700: '#7ea100',
          800: '#597300',
          900: '#344200',
        },
        coral: {
          500: '#FF4D6D', // Hot Coral
          600: '#e03d5b',
          750: '#c22d49',
        },
        dark: {
          50: '#f6f6f7',
          100: '#e1e1e4',
          200: '#c7c7cf',
          300: '#a3a3b0',
          400: '#79798c',
          500: '#5c5c70',
          600: '#484859',
          700: '#3c3c4b',
          800: '#1e1e24',
          900: '#111114',
          950: '#080818', // SaaS Dark Background
        },
        'light-bg': '#F0EFFF',
        'dark-bg': '#080818',
        'dark-surface': 'rgba(255, 255, 255, 0.04)',
        'light-surface': '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
        hero: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
        'fade-in': 'fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'glow-pulse': 'glow-pulse 2s infinite alternate',
        'heart-bounce': 'heart-bounce 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        'aurora': 'aurora 20s linear infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'glow-pulse': {
          '0%': { 'box-shadow': '0 0 5px rgba(79, 53, 255, 0.2)' },
          '100%': { 'box-shadow': '0 0 20px rgba(79, 53, 255, 0.5)' },
        },
        'heart-bounce': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.4)' },
          '100%': { transform: 'scale(1)' },
        },
        'aurora': {
          '0%': { transform: 'translate(0px, 0px) rotate(0deg)' },
          '50%': { transform: 'translate(50px, 100px) rotate(180deg)' },
          '100%': { transform: 'translate(0px, 0px) rotate(360deg)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
