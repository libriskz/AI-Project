import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./types/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B1020",
        accent: "#4F46E5",
        cyan: "#06B6D4",
        text: "#F8FAFC",
      },
      boxShadow: {
        glow: "0 0 42px rgba(79, 70, 229, 0.35)",
        cyan: "0 0 32px rgba(6, 182, 212, 0.22)",
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at top left, rgba(79,70,229,0.35), transparent 32rem), radial-gradient(circle at bottom right, rgba(6,182,212,0.22), transparent 30rem)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
