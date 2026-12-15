/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF5',
          100: '#FAF5EA',
          200: '#F3E9D2',
          300: '#E8D9B5',
        },
        gold: {
          300: '#E5C878',
          400: '#D4AF37',
          500: '#C9A227',
          600: '#A8821C',
          700: '#8A6914',
        },
        brown: {
          500: '#7C5A3A',
          600: '#6B4B2F',
          700: '#5A3D26',
          800: '#46301E',
          900: '#332315',
        },
        maroon: {
          600: '#9B2C2C',
          700: '#7B1F1F',
          800: '#631616',
        },
      },
      fontFamily: {
        devanagari: ['"Noto Sans Devanagari"', 'Mukta', 'sans-serif'],
        display: ['"Playfair Display"', '"Noto Sans Devanagari"', 'serif'],
        body: ['Mukta', '"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(70, 48, 30, 0.08)',
        cardHover: '0 10px 28px rgba(70, 48, 30, 0.16)',
      },
    },
  },
  plugins: [],
};
