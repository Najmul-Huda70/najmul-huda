import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        card: "var(--card)",
        border: "var(--border)",
        text: "var(--text)",
        muted: "var(--muted)",
        "btn-bg": "var(--btn-bg)",
        "btn-text": "var(--btn-text)",
        "btn-hover": "var(--btn-hover)",

        surface: "var(--surface)",
        surface2: "var(--surface2)",
        text2: "var(--text2)",
        text3: "var(--text3)",
        accent: "var(--accent)",
        "accent-text": "var(--accent-text)",
        primary: "var(--primary)",
        "primary-text": "var(--primary-text)",
        brand: "rgb(var(--brand) / <alpha-value>)",
        "brand-surface": "rgb(var(--brand-surface) / <alpha-value>)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        type: {
          to: { width: "16ch" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        type: "type 1.4s steps(20) forwards",
        fadeUp: "fadeUp .7s ease forwards",
      },
      screens: {
        xxs: "360px",
        xs: "400px",
      },
    },
  },
  plugins: [],
};
export default config;
