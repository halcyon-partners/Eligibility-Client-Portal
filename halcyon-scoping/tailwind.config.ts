import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        hp: {
          teal:        "#2A7F7F",
          "teal-dark": "#1F6060",
          "teal-tint": "#E6F4F4",
          gold:        "#E8A020",
          "gold-tint": "#FDF3E0",
          ocean:       "#0D3D3D",
          parchment:   "#F7F5F0",
          "parchment-dark": "#EDEAE3",
          border:      "#E0DDD6",
          body:        "#1A1A1A",
          muted:       "#6B6B6B",
          white:       "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
