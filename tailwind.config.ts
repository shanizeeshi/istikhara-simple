import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        amiri: ["var(--font-amiri)", "serif"],
      },
      colors: {
        emeraldDeep: "#064e3b",
        gold: "#d4af37",
        cream: "#fefce8",
        night: "#022c22",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(2, 44, 34, 0.22)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(212, 175, 55, 0.18), transparent 32%), linear-gradient(180deg, rgba(2,44,34,0.96) 0%, rgba(6,78,59,0.93) 45%, rgba(254,252,232,1) 100%)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
