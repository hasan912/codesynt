import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        agencyBg: "var(--bg-agency)",
        agencyText: "var(--text-main)",
        agencyPrimary: "var(--primary-accent)",
        agencySecondary: "var(--secondary-accent)",
        agencyOrange: "var(--primary-accent)",
        agencyDark: "var(--text-main)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
    },
  },
  plugins: [],
}

export default config
