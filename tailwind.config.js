/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        pageBg: "#F6F6F6",
        cream: "#F4D9A6",
        primary: "#E6932F",
        brown: "#5A2E0F",
      },
      fontFamily: {
        baloo: ['"Baloo 2"', "cursive"],
      },
    },
  },
  plugins: [],
}