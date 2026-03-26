/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // This makes 'font-sans' use Inter
        sans: ['Inter', 'sans-serif'], 
      },
      colors: {
        // Official Swiggy Orange
        orange: {
          500: '#fc8019',
        },
        // Swiggy's dark text color
        gray: {
          800: '#282c3f',
          500: '#686b78',
          400: '#93959f',
        }
      }
    },
  },
  plugins: [],
}