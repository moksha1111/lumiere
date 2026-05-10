/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fff1f2',
          100: '#ffe4e6',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          900: '#881337',
        },
        gold: {
          400: '#e6c591',
          500: '#d4a574',
          600: '#be8e50',
        },
        cream: '#fdfaf6',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(251, 113, 133, 0.25)',
        petal: '0 20px 50px -20px rgba(244, 63, 94, 0.3)',
      },
    },
  },
  plugins: [],
}
