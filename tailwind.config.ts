import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        body: ["var(--font-body)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
      },
      colors: {
        background: "#050816",
        foreground: "#f5f7ff",
        muted: "#8f9bb7",
        border: "rgba(148, 163, 184, 0.18)",
        panel: "rgba(8, 15, 34, 0.74)",
        highlight: "#4da3ff",
        glow: "#72c3ff",
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(circle at top, rgba(77, 163, 255, 0.14), transparent 32%), linear-gradient(180deg, rgba(5, 8, 22, 0.96), rgba(5, 8, 22, 1))",
      },
      boxShadow: {
        glow: "0 8px 22px rgba(77, 163, 255, 0.12)",
        card: "0 10px 28px rgba(2, 6, 23, 0.26)",
      },
      animation: {
        float: "float 10s ease-in-out infinite",
        pulseSoft: "pulseSoft 8s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [],
};

export default config;
