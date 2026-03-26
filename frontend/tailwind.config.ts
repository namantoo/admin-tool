/**
 * ============================================================
 *  TAILWIND THEME — NaPro editorial palette
 *  Reference: napro.vercel.app
 *
 *  To rebrand: change the 6 core palette values at the top.
 *  Everything else derives from them via semantic aliases.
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
        // ── Core palette (6 values → change here to rebrand) ──────────────
        cream:        "#EDEBE3",   // warm page background
        "cream-dark": "#E4E1D8",   // slightly darker for hover states
        ink:          "#111111",   // primary text (near-black)
        "ink-muted":  "#717171",   // secondary text
        "ink-faint":  "#AAAAAA",   // placeholder / disabled
        rouge:        "#E53E2D",   // red accent dot / label
        border:       "#D8D4CA",   // default border
        "border-strong": "#B8B4AA",

        // ── Semantic aliases used across components ────────────────────────
        primary: {
          DEFAULT: "#111111",
          hover:   "#333333",
        },
        danger: {
          DEFAULT: "#E53E2D",
          hover:   "#C9341F",
          light:   "#FEF2F0",
        },
        success: {
          DEFAULT: "#2D7D46",
          light:   "#F0FAF4",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted:   "#EDEBE3",   // same as cream
          border:  "#D8D4CA",
        },

        // ── Sidebar (same cream — no dark panel) ──────────────────────────
        sidebar: {
          bg:     "#EDEBE3",
          hover:  "#E4E1D8",
          active: "#DEDAD0",
          text:   "#111111",
          muted:  "#717171",
          border: "#D8D4CA",
        },
      },

      fontFamily: {
        // ── Change font name here to retheme globally ──
        sans:    ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
        mono:    ["JetBrains Mono", "monospace"],
      },

      fontSize: {
        // Tighter label size used throughout the editorial design
        "2xs": ["0.65rem", { lineHeight: "1rem", letterSpacing: "0.08em" }],
      },

      boxShadow: {
        // Almost no shadows — just one subtle one for modals
        modal: "0 8px 40px 0 rgba(0,0,0,0.10)",
      },

      borderRadius: {
        DEFAULT: "0.25rem",
        sm:      "0.125rem",
        lg:      "0.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
