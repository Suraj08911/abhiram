/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}", // <--- Yeh line honi chahiye
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: "#0a0e27",
        brandBlue: "#2563eb",
        brandPurple: "#7c3aed",
        brandGold: "#f59e0b",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #f59e0b 100%)",
      },
    },
  },
  plugins: [],
};