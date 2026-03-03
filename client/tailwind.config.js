/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        "surface-2": "var(--color-surface-2)",
        sienna: "var(--color-sienna)",
        copper: "var(--color-copper)",
        gold: "var(--color-gold)",
        cream: "var(--color-cream)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        sans: ["Sora", "sans-serif"],
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        shimmer: "shimmer 2s linear infinite",
        fadeUp: "fadeUp 0.7s ease forwards",
        marquee: "marquee 18s linear infinite",
      },
      boxShadow: {
        copper: "0 8px 30px rgba(196, 105, 42, 0.35)",
      },
    },
  },
  plugins: [],
};
