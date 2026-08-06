/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        peacock: {
          dark: '#FBF6EA',
          medium: '#F5EDD8',
          light: '#FDF8F0',
        },
        gold: {
          liquid: '#8C6A1F',
          muted: '#6E5C3B',
          glow: '#B34700',
        },
        saffron: {
          DEFAULT: '#B34700',
          hover: '#993D00',
        },
        emerald: {
          DEFAULT: '#026848',
          hover: '#014D35',
        },
        ivory: '#1B1710',
      },
      fontFamily: {
        devanagari: ['"Tiro Devanagari Hindi"', 'serif'],
        english: ['"Cinzel"', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
      },
      animation: {
        'glow-pulse': 'glowPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow-cw': 'spinSlowCw 30s linear infinite',
        'spin-slow-ccw': 'spinSlowCcw 45s linear infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 15px rgba(243, 202, 107, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(243, 202, 107, 0.7)' },
        },
        spinSlowCw: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        spinSlowCcw: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}


