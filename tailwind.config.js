/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        green: {
          cafe: '#5D8736',
          mid: '#809D3C',
          light: '#A9C46C',
          cream: '#F4FFC3',
        }
      }
    },
  },
  plugins: [],
}