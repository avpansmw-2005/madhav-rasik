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
          dark: '#050A12',
          medium: '#0B1426',
          light: '#13223F',
        },
        gold: {
          liquid: '#F3CA6B',
          muted: '#C5B288',
          glow: '#FFDF94',
        },
        saffron: {
          DEFAULT: '#E66A00',
          hover: '#CC5E00',
        },
        emerald: {
          DEFAULT: '#026848',
          hover: '#014D35',
        },
        ivory: '#FDFBF7',
      },
      fontFamily: {
        devanagari: ['"Rozha One"', 'serif'],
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


