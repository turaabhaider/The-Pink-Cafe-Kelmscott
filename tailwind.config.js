/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        pinkbrand: {
          DEFAULT: "#F3B6C8",
          soft: "#FCEEF3",
          blush: "#F9DCE6",
          rose: "#D97A9B",
          deep: "#B85679",
        },
        cream: "#FFF9F6",
        cocoa: {
          DEFAULT: "#3A2529",
          dark: "#241619",
          muted: "#6B4F55",
        },
      },
      fontFamily: {
        script: ['"Great Vibes"', "cursive"],
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};