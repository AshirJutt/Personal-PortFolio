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
        "hero-radial": "radial-gradient(circle at top, rgba(77, 163, 255, 0.22), transparent 34%), radial-gradient(circle at 80% 20%, rgba(114, 195, 255, 0.18), transparent 28%), linear-gradient(180deg, rgba(5, 8, 22, 0.95), rgba(5, 8, 22, 1))",
      },
      boxShadow: {
        glow: "0 10px 40px rgba(77, 163, 255, 0.16)",
        card: "0 18px 60px rgba(2, 6, 23, 0.45)",
      },
      animation: {
        float: "float 10s ease-in-out infinite",
        pulseSoft: "pulseSoft 6s ease-in-out infinite",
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
