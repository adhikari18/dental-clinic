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
          DEFAULT: "#173B45",
          dark: "#0F2930",
          light: "#214E5B",
        },
        secondary: {
          DEFAULT: "#7FAEAC",
          dark: "#3D7270",
          light: "#BFD8D6",
          subtle: "#EBF3F2",
        },
        surface: {
          soft: "#F7F9F7",
          sand: "#E8E3D9",
          sandLight: "#F3F0EA",
          white: "#FFFFFF",
        },
        charcoal: {
          DEFAULT: "#263238",
          muted: "#4A5A60",
          subtle: "#627278",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 10px 30px -10px rgba(23, 59, 69, 0.06)",
        card: "0 4px 20px -4px rgba(23, 59, 69, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;

