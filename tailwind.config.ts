import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // background: "var(--background)",
        // foreground: "var(--foreground)",
        "light-text": "#000000",
        "light-bg": "#f5f5f5",
        "light-color": "#f97316",
        "light-button-accent": "#f97316",
        "light-button-muted": "#f4efee",
        "light-text-muted": "#787878",
        "light-text-inverted": "#ffffff",
        "light-muted": "#c8c8c8",
        "dark-text": "#ffffff",
        "dark-bg": "#121212",
        "dark-color": "#e34d0a",
        "dark-button-accent": "#e34d0a",
        "dark-button-muted": "#1a1a1a",
        "dark-text-muted": "#969696",
        "dark-text-inverted": "#ffffff",
        "dark-muted": "#242424",
      },
    },
  },
  plugins: [],
} satisfies Config;
