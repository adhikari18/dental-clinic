import type { Config } from "tailwindcss";

/**
 * BRIGHT — friendly family theme.
 * Token names match the other templates so every page works unchanged;
 * only the values (and a few extra accents) differ.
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
          DEFAULT: "#1E5AA8",
          dark: "#163F78",
          light: "#2F6FC4",
        },
        secondary: {
          DEFAULT: "#FFC94D",
          dark: "#8A5300",
          light: "#FFE7A8",
          subtle: "#FFF6DD",
        },
        coral: {
          DEFAULT: "#FF7A66",
          dark: "#B93A28",
          subtle: "#FFECE8",
        },
        mint: {
          DEFAULT: "#2BB58F",
          dark: "#11745A",
          subtle: "#DDF6EE",
        },
        sky: {
          subtle: "#E6F0FF",
        },
        surface: {
          soft: "#F5F9FF",
          sand: "#E1E9F5",
          sandLight: "#FFF8EC",
          white: "#FFFFFF",
        },
        charcoal: {
          DEFAULT: "#1C2B3A",
          muted: "#465769",
          subtle: "#5E7083",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 18px 40px -18px rgba(30, 90, 168, 0.28)",
        card: "0 8px 24px -10px rgba(30, 90, 168, 0.18)",
        pop: "0 14px 30px -12px rgba(28, 43, 58, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
