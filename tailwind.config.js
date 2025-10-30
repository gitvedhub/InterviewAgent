/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "blue-50": "#f0f8ff",
        "blue-100": "#dceeff",
        "blue-200": "#b6e0ff",
        "blue-400": "#5ab0ff",
        "blue-600": "#007bff",
        "navy-900": "#001f3f",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};
