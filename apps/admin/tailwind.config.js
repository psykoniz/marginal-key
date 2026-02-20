/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'marginal-blue': '#000033',
        'marginal-orange': '#FF4400',
      },
      letterSpacing: {
        'widest-marginal': '.2em',
      }
    },
  },
  plugins: [],
}
