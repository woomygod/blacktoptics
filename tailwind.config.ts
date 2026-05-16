import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#050505",
          900: "#0a0a0a",
          850: "#111111",
          800: "#1a1a1a",
          700: "#262626",
          600: "#3a3a3a",
        },
        accent: {
          DEFAULT: "#ED1C24",
          600: "#c8141b",
          500: "#ED1C24",
          400: "#f24048",
          300: "#f57078",
        },
        brand: {
          red: "#ED1C24",
          green: "#00A651",
          blue: "#00AEEF",
        },
        bone: {
          DEFAULT: "#f5f5f4",
          muted: "#a8a29e",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(ellipse at center, rgba(237,28,36,0.18) 0%, rgba(10,10,10,0) 60%)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
