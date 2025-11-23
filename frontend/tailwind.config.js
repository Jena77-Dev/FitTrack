/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  darkMode: "class", //should be at the root
  theme: {
    extend: {
      colors: {
        "primary": "#ec3e13",//orange
        // "primary": "#6c13ed",
        "background-light": "#f8f6f6",//orange
        // "background-light": "#f7f6f8",
        "background-dark": "#221410",//orange
        // "background-dark": "#171022",
        "neutral-100": "#f3f4f6",
        "neutral-200": "#e5e7eb",
        "neutral-300": "#d1d5db",
        "neutral-600": "#4b5563",
        "neutral-700": "#374151",
        "neutral-800": "#1f2937",
      },
      fontFamily: {
        "display": ["Lexend"],
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px",
      },
    },
  },
  plugins: [],
}
