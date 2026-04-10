const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ==============================================================
        // 🎨 UI COLOR THEME: Extremely easy way to change website color!
        // To change the primary color everywhere in the UI, just change
        // 'colors.blue' below to 'colors.indigo', 'colors.emerald', etc.
        // ==============================================================
        primary: colors.blue,
      }
    },
  },
  plugins: [],
}