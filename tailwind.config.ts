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
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: "var(--card)",
        "card-panel": "var(--card-panel)",
        "card-foreground": "var(--card-foreground)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        border: "var(--border)",
        primary: "var(--primary)",
        "primary-foreground": "var(--primary-foreground)",
        secondary: "var(--secondary)",
        gold: "var(--gold)",
        emerald: "var(--emerald)",
        harbor: "var(--harbor)",
        "harbor-ink": "var(--harbor-ink)",
        "harbor-muted": "var(--harbor-muted)",
        cta: "var(--cta)",
        "cta-hover": "var(--cta-hover)",
        "cta-foreground": "var(--cta-foreground)",
        warn: "var(--warn)",
        "warn-foreground": "var(--warn-foreground)",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
