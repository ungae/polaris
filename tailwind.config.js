// Tailwind CSS configuration for Polaris UI
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#d7baff",
        "primary-container": "#bd93f9",
        "on-primary": "#411478",
        secondary: "#ffb86c",
        "on-secondary": "#492900",
        tertiary: "#75d4e8",
        "tertiary-container": "#53b4c7",
        accent: "#53b4c7", // compatibility with existing components
        surface: "#121411",
        "on-surface": "#e3e3dd",
        "on-surface-variant": "#ccc3d3",
        background: "#121411",
        "on-background": "#e3e3dd",
        "surface-container-lowest": "#0d0f0c",
        "surface-container-low": "#1a1c19",
        "surface-container": "#1e201d",
        "surface-container-high": "#292b27",
        "surface-container-highest": "#333531",
        error: "#ffb4ab",
        comet: "#c0c0ff",
        supernova: "#ffda77",
        oracle: "#ff7f50",
        nebula: "#ffefd5"
      },
      fontFamily: {
        display: ["'Hanken Grotesk'", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        nebula: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.7" },
          "50%": { transform: "scale(1.05)", opacity: "1" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        spin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 0 rgba(255,255,255,0)" },
          "100%": { boxShadow: "0 0 10px rgba(255,255,255,0.8)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        nebula: "nebula 8s ease-in-out infinite",
        pulse: "pulse 2s ease-in-out infinite",
        spin: "spin 1s linear infinite",
        glow: "glow 3s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
    },
  },
  plugins: [],
};
