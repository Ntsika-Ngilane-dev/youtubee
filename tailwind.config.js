/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'yt-red': '#FF0000',
        'yt-dark': '#0f0f0f',
        'yt-dark-secondary': '#212121',
        'yt-light': '#f9f9f9',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
