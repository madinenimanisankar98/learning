import type { Config } from "tailwindcss";

// Colours read CSS variables so the theme picker can change them at runtime.
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--primary) / <alpha-value>)",
        secondary: "rgb(var(--secondary) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        navy: "#0b1120",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, rgb(var(--grad-1)) 0%, rgb(var(--grad-2)) 50%, rgb(var(--grad-3)) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
