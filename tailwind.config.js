/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0B2545',
        trust: '#1E5EFF',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
        surface: '#F5F7FA',
        surfacedark: '#0F172A',
      },
      fontFamily: {
        heading: ['Manrope', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: { '2xl': '1rem' },
    },
  },
  plugins: [],
}
