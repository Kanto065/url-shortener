/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        // Body / UI: clean modern sans, system stack first so iOS/Android
        // get their native UI fonts (matches Instagram's app behaviour).
        sans: [
          "ui-sans-serif",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Inter",
          "Roboto",
          "system-ui",
          "sans-serif",
        ],
        // Brand wordmark — Instagram-logo-style cursive. Loaded from
        // Google Fonts in index.html.
        brand: ['"Grand Hotel"', "cursive"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      colors: {
        // Vermilion red — the "Japanese sun" tone, used across pan-Asian
        // visual culture (Japan, China, Korea, Vietnam). Single accent
        // anchors the dark theme.
        brand: {
          50: "#fff1f1",
          100: "#ffe1e1",
          200: "#ffc6c6",
          300: "#ff9b9b",
          400: "#fb6363",
          500: "#ed3333",
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
          900: "#7f1d1d",
        },
        // Sparing gold accent for highlights (imperial/Asian motif).
        gold: {
          400: "#e6c069",
          500: "#d4af37",
          600: "#b8932b",
        },
        // Page background tones — near-black with a hint of warmth.
        ink: {
          900: "#0a0a0c",
          800: "#111114",
          700: "#1a1a1f",
        },
      },
    },
  },
  plugins: [],
};
