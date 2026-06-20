/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        app: {
          bg: '#0a0e1c',
          sidebar: '#0d1126',
          card: '#141938',
          border: '#242b52',
          muted: '#8b93b8',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(124,58,237,0.15), 0 8px 24px -8px rgba(76,29,149,0.35)',
      },
    },
  },
  plugins: [],
};
