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
        // Rustic & Earthy palette
        frog: {
          green: "#5C7A3E",       // olive green
          "green-light": "#7A9F52",
          "green-dark": "#3D5229",
          cream: "#F5F0E8",       // warm cream
          "cream-dark": "#EDE5D0",
          terracotta: "#C17A4A",  // terracotta accent
          "terracotta-dark": "#A5632F",
          brown: "#6B4E37",       // warm brown
          "brown-light": "#8B6A50",
          charcoal: "#2C2C2C",    // near-black for text
          muted: "#7A7060",       // muted warm grey
        },
      },
      fontFamily: {
        serif: ["Lora", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      typography: (theme: (key: string) => string) => ({
        rustic: {
          css: {
            "--tw-prose-body": theme("colors.frog.charcoal"),
            "--tw-prose-headings": theme("colors.frog.green-dark"),
            "--tw-prose-links": theme("colors.frog.green"),
            "--tw-prose-bold": theme("colors.frog.charcoal"),
            "--tw-prose-quotes": theme("colors.frog.brown"),
            "--tw-prose-quote-borders": theme("colors.frog.terracotta"),
            "--tw-prose-hr": theme("colors.frog.cream-dark"),
          },
        },
      }),
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
