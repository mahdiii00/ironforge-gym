import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        iron: "#080808",
        ember: "#E11D48",
        "ember-dark": "#BE123C",
        steel: "#1A1A1A",
        "steel-light": "#2A2A2A",
      },
      fontFamily: {
        heading: ["'Black Han Sans'", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(225, 29, 72, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(225, 29, 72, 0.6)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
