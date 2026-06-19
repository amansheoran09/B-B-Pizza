/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Warm, appetizing brand palette
        brand: {
          red: "#C8102E", // vivid tomato red
          redDark: "#8E0B20", // crust / hover
          redDeep: "#5E0715", // deepest accent
          yellow: "#FBBF24", // melty cheese yellow
          gold: "#F59E0B", // amber accent
          cream: "#FFF7ED", // soft warm background
          sand: "#FCEFDD", // panel tint
        },
        veg: "#15803D", // pure-veg green
        ink: "#1A1614", // near-black warm text
        muted: "#6B5E57", // warm gray text
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        display: [
          '"Bricolage Grotesque"',
          "Poppins",
          "ui-sans-serif",
          "sans-serif",
        ],
        serif: ['"Playfair Display"', "ui-serif", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.08)",
        card: "0 4px 20px rgba(140,11,32,0.06)",
        cardHover: "0 18px 40px rgba(140,11,32,0.14)",
        cart: "0 -6px 24px rgba(0,0,0,0.12)",
        glow: "0 20px 60px rgba(200,16,46,0.35)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(120% 120% at 80% 0%, rgba(251,191,36,0.18) 0%, transparent 45%), radial-gradient(110% 110% at 0% 100%, rgba(94,7,21,0.55) 0%, transparent 50%)",
        "warm-fade":
          "linear-gradient(180deg, #FFF7ED 0%, #FFFFFF 100%)",
      },
      keyframes: {
        pop: {
          from: { opacity: "0", transform: "translateY(8px) scale(0.98)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        pop: "pop 0.25s ease-out",
        fadeUp: "fadeUp 0.6s ease-out both",
        marquee: "marquee 22s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
