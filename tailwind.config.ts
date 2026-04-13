import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{mdx,md}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#08111f",
        sand: "#f7f2ea",
        brass: "#f6b85d",
        coral: "#ff7a48",
        tide: "#74d0cf",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(0, 0, 0, 0.35)",
      },
      borderRadius: {
        shell: "1.75rem",
      },
      fontFamily: {
        display: ["Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"],
        body: ["Trebuchet MS", "Segoe UI", "Verdana", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
