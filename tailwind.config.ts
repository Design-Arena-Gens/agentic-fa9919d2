import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
        display: ["Space Grotesk", "ui-sans-serif", "system-ui"]
      },
      colors: {
        ink: {
          900: "#05060D",
          700: "#0A1024",
          500: "#151B34"
        },
        acid: {
          400: "#72F1B8",
          500: "#4FE49C"
        }
      },
      backgroundImage: {
        "grid-ink": "radial-gradient(circle at center, rgba(255,255,255,0.2) 0, rgba(255,255,255,0) 60%)",
        "hero-gradient": "linear-gradient(135deg, rgba(79, 228, 156, 0.15), rgba(94, 121, 255, 0.12))"
      }
    }
  },
  plugins: []
};

export default config;
