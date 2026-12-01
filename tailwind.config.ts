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
        cinematic: {
          bg: "#030303",
          matte: "#080808",
          charcoal: "#121212",
          card: "#0d0d0e",
          border: "#1f1f22",
          "border-subtle": "#161618",
          gold: "#D6A83F",
          "gold-light": "#E7C76B",
          "gold-pale": "rgba(214, 168, 63, 0.12)",
          ivory: "#F5F0E6",
          silver: "#E5E7EB",
          muted: "#88888C",
        },
        brand: {
          primary: "#1F4EAA",
          "primary-dark": "#183D88",
          "primary-light": "#3A6BC4",
          "primary-pale": "#EBF2FF",
          secondary: "#6B6D70",
          "secondary-dark": "#4A4C4F",
          "secondary-light": "#9A9C9F",
          "secondary-pale": "#F2F4F7",
          bg: "#FFFFFF",
          "bg-alt": "#F7F8FA",
          "bg-elevated": "#FFFFFF",
          text: "#1A1A1A",
          muted: "#6B6D70",
          border: "#E0E2E5",
          "border-subtle": "#ECEEF1",
          success: "#2E7D32",
          "success-dark": "#256629",
          "success-light": "#E8F5E9",
          error: "#BA1A1A",
          "error-container": "#FFDAD6",
          "error-dark": "#93000A",
        },
      },
      fontFamily: {
        headline: ["var(--font-sora)", "system-ui", "sans-serif"],
        body: ["var(--font-hanken)", "system-ui", "sans-serif"],
        mono: ["var(--font-hanken)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 2px 0 rgba(0, 0, 0, 0.03)",
        card: "0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 1px 2px -1px rgba(0, 0, 0, 0.04)",
        elevated: "0 10px 30px -10px rgba(31, 78, 170, 0.08)",
        modal: "0 20px 40px -15px rgba(0, 0, 0, 0.15)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out forwards",
        "pulse-subtle": "pulseSubtle 3s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
