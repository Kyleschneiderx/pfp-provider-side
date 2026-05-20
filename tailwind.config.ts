import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        pfp: {
          primary: "var(--pfp-primary)",
          "primary-soft": "var(--pfp-primary-soft)",
          "primary-dark": "var(--pfp-primary-dark)",
          "primary-deep": "var(--pfp-primary-deep)",
          "primary-light": "var(--pfp-primary-light)",
          "bg-soft": "var(--pfp-bg-soft)",
          "bg-cream": "var(--pfp-bg-cream)",
          accent: "var(--pfp-accent)",
          "accent-dark": "var(--pfp-accent-dark)",
          mint: "var(--pfp-mint)",
          sky: "var(--pfp-sky)",
          text: "var(--pfp-text)",
          muted: "var(--pfp-muted)",
          border: "var(--pfp-border)",
          white: "var(--pfp-white)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      borderRadius: {
        card: "24px",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(23, 24, 59, 0.14)",
        card: "0 10px 40px -16px rgba(23, 24, 59, 0.22)",
        cta: "0 14px 34px -10px rgba(115, 108, 237, 0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
