import type { Config } from "tailwindcss";

/**
 * CLINICAL — modern medical theme: navy + sky blue, crisp cards, moderate radii.
 * Token names match the other templates so every page works unchanged.
 */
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
          DEFAULT: "#0B3B6F",
          dark: "#082A50",
          light: "#14549A",
        },
        secondary: {
          DEFAULT: "#0EA5E9",
          dark: "#0369A1",
          light: "#BAE6FD",
          subtle: "#F0F9FF",
        },
        success: {
          DEFAULT: "#0F9F6E",
          subtle: "#E7F8F1",
        },
        surface: {
          soft: "#F5F8FC",
          sand: "#E2E8F0",
          sandLight: "#EEF3F9",
          white: "#FFFFFF",
        },
        charcoal: {
          DEFAULT: "#0F172A",
          muted: "#475569",
          subtle: "#64748B",
        },
      },
      borderRadius: {
        "2xl": "0.875rem",
        "3xl": "1rem",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 20px 45px -20px rgba(11, 59, 111, 0.25)",
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 6px 18px -8px rgba(11, 59, 111, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
