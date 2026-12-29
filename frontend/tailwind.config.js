/** @type {import('tailwindcss').Config} */
module.exports = {
  blocklist: ["overline"],
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      opacity: { 8: "0.08", 97: "0.97", 98: "0.98" },
      colors: {
        void: "#050914",
        surface: "#080e1e",
        elevated: "#0c1530",
        gold: { DEFAULT: "#f59e0b", light: "#fde68a", deep: "#b45309" },
        royal: "#2563eb",
        electric: "#22d3ee",
        royalpurple: "#7c3aed",
      },
      fontFamily: {
        display: ['"Cinzel"', '"Cinzel Decorative"', "serif"],
        body: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        editorial: ['"JetBrains Mono"', "monospace"],
        telugu: ['"Noto Sans Telugu"', "sans-serif"],
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
