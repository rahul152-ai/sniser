import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0f1416",
        panel: "#171d20",
        "panel-2": "#1d2528",
        line: "#262d30",
        brand: {
          DEFAULT: "#9dd84a",
          dark: "#8cc93c",
          soft: "#bfe87a",
        },
        muted: "#9aa3a6",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "1180px",
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};

export default config;
