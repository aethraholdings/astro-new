/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        signature: ['"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        burgundy: {
          950: '#1b0409',
          900: '#2a0710',
          800: '#3d0c18',
          700: '#561322',
        },
        ivory: {
          50: '#fdfaf4',
          100: '#f7efe2',
          200: '#efe1cc',
          300: '#e2ccb0',
        },
        gold: {
          100: '#fdf3dc',
          200: '#f5d99c',
          300: '#e8bd6a',
          400: '#d59d43',
          500: '#b37a27',
        },
      },
    },
  },
  plugins: [],
}
