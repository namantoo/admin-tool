/**
 * ============================================================
 *  TAILWIND THEME CONFIG
 *  Change brand colors and fonts here — affects the whole app.
 *  Colors inspired by namantoo's personal design palette.
 * ============================================================
 */
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ---- Core palette (from v1-portfolio) -----------------------------------
        // Swap these 6 values to instantly rebrand the whole app
        "deep-bg":   "#050816",   // darkest bg — sidebar root
        "dark-card": "#151030",   // card on dark bg
        "muted":     "#aaa6c3",   // secondary text on dark bg
        "black-100": "#100d25",
        "black-200": "#090325",
        "off-white":  "#f3f3f3",

        // ---- Brand / accent -----------------------------------------------------
        brand: {
          50:  "#ede9fe",
          100: "#ddd6fe",
          200: "#c4b5fd",
          300: "#a78bfa",
          400: "#8b5cf6",
          500: "#7c3aed", // primary action
          600: "#6d28d9",
          700: "#5b21b6",
          800: "#4c1d95",
          900: "#3b0764",
        },

        // ---- Semantic aliases used across components ----------------------------
        primary: {
          DEFAULT: "#7c3aed",
          hover:   "#6d28d9",
          light:   "#ede9fe",
          text:    "#4c1d95",
        },
        danger: {
          DEFAULT: "#ef4444",
          hover:   "#dc2626",
          light:   "#fef2f2",
        },
        success: {
          DEFAULT: "#22c55e",
          light:   "#f0fdf4",
        },

        // ---- Light surface (main content area) ---------------------------------
        surface: {
          DEFAULT: "#ffffff",
          muted:   "#f5f5f8",
          border:  "#e4e4e7",
        },

        // ---- Sidebar (dark navy — matches portfolio palette) --------------------
        sidebar: {
          bg:     "#050816",
          card:   "#151030",
          hover:  "#1a1445",
          active: "#2d1b69",
          text:   "#aaa6c3",
          icon:   "#7c6dcf",
          border: "#1e1b4b",
        },
      },

      fontFamily: {
        // ---- Swap font name here to retheme typography globally ----
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },

      boxShadow: {
        card:   "0px 10px 40px -10px #211e35",
        "card-sm": "0px 4px 20px -4px #211e3560",
      },

      borderRadius: {
        DEFAULT: "0.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
