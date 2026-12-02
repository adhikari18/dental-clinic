import type { Config } from "tailwindcss";

/**
 * SERENE — boutique spa theme: ivory, deep teal and brass, serif headings,
 * arch-shaped imagery and quiet, generous spacing.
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
          DEFAULT: "#22423F",
          dark: "#162C2A",
          light: "#2F5753",
        },
        secondary: {
          DEFAULT: "#B08D57",
          dark: "#7A5A2B",
          light: "#E6D5B8",
          subtle: "#F6EFE3",
        },
        surface: {
          soft: "#FAF7F2",
          sand: "#E9E1D4",
          sandLight: "#F3EDE3",
          white: "#FFFFFF",
        },
        charcoal: {
          DEFAULT: "#2B2A28",
          muted: "#5E5A54",
          subtle: "#736D66",
        },
      },
      // Only 400/500 weights are loaded; map heavier utilities to 500 so
      // browsers never synthesize faux-bold text.
      fontWeight: {
        semibold: "500",
        bold: "500",
        extrabold: "500",
      },
      borderRadius: {
        "2xl": "0.375rem",
        "3xl": "0.5rem",
        arch: "999px 999px 0.5rem 0.5rem",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 24px 50px -28px rgba(22, 44, 42, 0.35)",
        card: "0 10px 30px -18px rgba(22, 44, 42, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
