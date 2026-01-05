import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // Broaden content scope
  ],
  theme: {
    extend: {
      colors: {
        // Deep, immersive background
        dark: "#08080c",
        // Card background with transparency
        glass: "rgba(25, 25, 30, 0.75)",
        // Primary accent - vibrant electric blue
        primary: "#00eaff",
        // Secondary accent - deep violet
        secondary: "#00eaff",
        // Text colors
        "text-light": "#e0e0e0",
        "text-muted": "#a0a0a0",
      },
      backgroundImage: {
        "gradient-border": "linear-gradient(145deg, var(--tw-gradient-stops))",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      animation: {
        // Subtle background glow
        "glow-pulse": "glow-pulse 5s infinite ease-in-out",
        // Project card hover glow
        "border-spin": "border-spin var(--duration) linear infinite",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.7", transform: "scale(1.05)" },
        },
        "border-spin": {
          "100%": { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
