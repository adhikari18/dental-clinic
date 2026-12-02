import type { Config } from "tailwindcss";

/**
 * BOLD — contemporary theme: ink + lime, oversized grotesk type, bento grids.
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
          DEFAULT: "#111827",
          dark: "#0B0F17",
          light: "#1F2937",
        },
        secondary: {
          DEFAULT: "#B9F26B",
          dark: "#3B6D11",
          light: "#DDF9B8",
          subtle: "#F2FCE4",
        },
        surface: {
          soft: "#F4F5F1",
          sand: "#E3E5DE",
          sandLight: "#ECEEE7",
          white: "#FFFFFF",
        },
        charcoal: {
          DEFAULT: "#101828",
          muted: "#475467",
          subtle: "#5D6679",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 24px 60px -30px rgba(17, 24, 39, 0.45)",
        card: "0 2px 0 rgba(17, 24, 39, 0.04)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
