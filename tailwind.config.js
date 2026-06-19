/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Warm, appetizing brand palette
        brand: {
          red: "#B91C1C", // deep tomato red
          redDark: "#7F1212", // crust / hover
          yellow: "#FBBF24", // melty cheese yellow
          cream: "#FFFBEB", // soft warm background
        },
        ink: "#1F2937", // dark gray text
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.08)",
        cart: "0 -6px 24px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
