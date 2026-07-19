/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      colors: {
        // ── SOC Dark Palette ──────────────────────────────────────────
        "soc-bg":       "#0B0D11",   // near-black canvas
        "soc-surface":  "#111318",   // card background
        "soc-elevated": "#181C23",   // raised / hover surface
        "soc-border":   "#232731",   // subtle 1px dividers
        "soc-muted":    "#5A6070",   // secondary / timestamp text
        "soc-text":     "#E2E8F0",   // primary text  (contrast ≥ 15:1 on bg)
        // ── Semantic Alert Colors ─────────────────────────────────────
        critical:  "#E74C3C",        // red  — fire / intrusion
        warning:   "#F1C40F",        // amber — motion / loitering
        success:   "#2ECC71",        // green — normal / healthy
        accent:    "#3498DB",        // blue  — info / AI overlays
        // ── Legacy aliases (kept so old classes don't break) ─────────
        canvas:  "#0B0D11",
        ink:     "#E2E8F0",
        border:  "#232731",
        muted:   "#5A6070",
        surface: "#111318",
      },
      boxShadow: {
        "soc-card":           "0 1px 3px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.6)",
        "soc-glow-critical":  "0 0 20px rgba(231,76,60,0.20)",
        "soc-glow-warning":   "0 0 16px rgba(241,196,15,0.15)",
        "soc-glow-accent":    "0 0 16px rgba(52,152,219,0.20)",
        card:    "0 1px 3px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.6)",
        popover: "0 4px 16px rgba(0,0,0,0.6)",
      },
      borderRadius: {
        soc: "6px",
        xl:  "0.875rem",
      },
      transitionDuration: {
        250: "250ms",
      },
    },
  },
  plugins: [],
};
