import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./**/*.{md,liquid,html}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)"],
        heading: ["var(--font-heading)"],
      },
    },
  },
  plugins: [],
};

export default config;
