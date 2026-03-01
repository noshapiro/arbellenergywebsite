import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        white: "var(--white)",
        bg: "var(--bg)",
        bg2: "var(--bg2)",
        ink: "var(--ink)",
        ink2: "var(--ink2)",
        muted: "var(--muted)",
        border: "var(--border)",
        border2: "var(--border2)",
        sun: "var(--sun)",
        "sun-light": "var(--sun-light)",
        "sun-mid": "var(--sun-mid)",
        "sun-dark": "var(--sun-dark)",
        green: "var(--green)",
        "green-bg": "var(--green-bg)",
      },
      borderRadius: {
        r: "var(--r)",
        "r-lg": "var(--r-lg)",
        "r-xl": "var(--r-xl)",
      },
      boxShadow: {
        card: "var(--shadow)",
        "card-lg": "var(--shadow-lg)",
      },
      fontFamily: {
        manrope: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
