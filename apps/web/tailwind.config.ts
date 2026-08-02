import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14171F",
        paper: "#F7F7F4",
        surface: "#FFFFFF",
        border: "#E4E3DD",
        muted: "#6B6E76",
        accent: {
          DEFAULT: "#0F766E",
          light: "#CCFBF1",
          dark: "#0B5B54",
        },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};
export default config;
