// tailwind.config.ts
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
        brand: {
          darkest: "#030712", // slate-950
          dark: "#0f172a",    // slate-900
          lightDark: "#1e293b", // slate-800
          cyan: "#06b6d4",
          purple: "#a855f7",
          blue: "#3b82f6",
        },
      },
    },
  },
  plugins: [],
};
export default config;