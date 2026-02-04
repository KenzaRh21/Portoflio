/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["DM Serif Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        primary: "#2F4F3E",
        secondary: "#F6EEDC",
        accent: "#F4B41A",
        dark: "#0F0F0F",
      },
    },
  },
  plugins: [],
};
