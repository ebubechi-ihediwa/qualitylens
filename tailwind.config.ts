import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        steel: "#3b4a5a",
        "steel-dark": "#232d38",
        "steel-darker": "#171e26",
        "steel-light": "#4d5f72",
        orange: "#f4762a",
        "orange-light": "#ff9552",
        blueprint: "#8fd0ea",
      },
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      maxWidth: {
        "7xl": "80rem",
      },
    },
  },
  plugins: [],
};

export default config;
