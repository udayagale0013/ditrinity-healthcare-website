import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#176B87",
          dark: "#134F66",
          light: "#1F87A8",
        },
        teal: {
          DEFAULT: "#2BAE9B",
          light: "#E7F6F4",
          accent: "#5CC8C1",
        },
        navy: "#123047",
        text: {
          DEFAULT: "#18323F",
          muted: "#647783",
        },
        surface: {
          DEFAULT: "#F7FBFC",
          white: "#FFFFFF",
        },
        accent: {
          warm: "#F2A65A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1120px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(18, 48, 71, 0.06), 0 4px 16px rgba(18, 48, 71, 0.04)",
        "card-hover":
          "0 4px 12px rgba(18, 48, 71, 0.08), 0 12px 32px rgba(23, 107, 135, 0.1)",
        nav: "0 1px 0 rgba(18, 48, 71, 0.06), 0 4px 16px rgba(18, 48, 71, 0.04)",
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
