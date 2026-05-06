/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Modern "Catppuccin" style SaaS colors
        panel: "#1e1e2e",
        background: "#11111b",
        accent: "#cba6f7", // Soft Purple
        secondary: "#89b4fa", // Soft Blue
      },
    },
  },
  plugins: [],
}