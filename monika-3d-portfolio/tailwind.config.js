/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        lavender: { 50: '#f8f5ff', 100: '#f0ebfe', 200: '#e0d4fc', 300: '#c4b5e8', 500: '#9b7fd4' },
        rosesoft: '#f0c2d4',
        skyblue: '#b8d4f0',
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'scanline': 'scanline 4s linear infinite',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        glow: { '0%,100%': { boxShadow: '0 0 20px rgba(155,127,212,0.3)' }, '50%': { boxShadow: '0 0 40px rgba(155,127,212,0.6)' } },
        scanline: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100vh)' } },
      },
    },
  },
  plugins: [],
}
