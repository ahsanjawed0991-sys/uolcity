import type { Config } from "tailwindcss";

/**
 * Colour tokens live in src/app/globals.css as CSS variables so the whole
 * palette can be re-graded in one place. Tailwind maps them to utilities.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "rgb(var(--bg-0) / <alpha-value>)",
          0: "rgb(var(--bg-0) / <alpha-value>)",
          1: "rgb(var(--bg-1) / <alpha-value>)",
          2: "rgb(var(--bg-2) / <alpha-value>)",
          3: "rgb(var(--bg-3) / <alpha-value>)",
        },
        panel: "rgb(var(--panel) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        brand: {
          DEFAULT: "rgb(var(--brand) / <alpha-value>)",
          hover: "rgb(var(--brand-hover) / <alpha-value>)",
          deep: "rgb(var(--brand-deep) / <alpha-value>)",
        },
        cyanx: "rgb(var(--accent-cyan) / <alpha-value>)",
        muted: "rgb(var(--text-muted) / <alpha-value>)",
        gold: "rgb(var(--star) / <alpha-value>)",
        cat: {
          blue: "rgb(var(--cat-blue) / <alpha-value>)",
          purple: "rgb(var(--cat-purple) / <alpha-value>)",
          green: "rgb(var(--cat-green) / <alpha-value>)",
          orange: "rgb(var(--cat-orange) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "ui-sans-serif", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        glow: "0 0 40px -12px rgba(22,119,255,0.55)",
        "glow-cyan": "0 0 44px -12px rgba(25,195,255,0.6)",
        panel: "0 24px 60px -30px rgba(0,0,0,0.9), inset 0 1px 0 0 rgba(120,170,255,0.10)",
        pill: "0 10px 30px -12px rgba(22,119,255,0.85)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(90deg, #7FD8FF 0%, #19C3FF 35%, #1677FF 100%)",
        "text-gradient": "linear-gradient(95deg, #19C3FF 0%, #4FA3FF 55%, #1677FF 100%)",
        "panel-gradient": "linear-gradient(160deg, rgba(17,40,80,0.85) 0%, rgba(6,16,38,0.9) 100%)",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        pulseGlow: {
          "0%,100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        badgeBounce: {
          "0%": { transform: "scale(1)" },
          "35%": { transform: "scale(1.45)" },
          "65%": { transform: "scale(0.9)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        shimmer: "shimmer 3.5s linear infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
        badgeBounce: "badgeBounce 0.55s cubic-bezier(.34,1.56,.64,1)",
      },
    },
  },
  plugins: [],
};

export default config;
