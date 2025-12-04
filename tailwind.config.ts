import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        geistMono: ["Open Sans", "sans-serif"],
      },
      screens: {
        "short-md": {
          raw: "(max-height: 600px)",
        },
        "short-lg": {
          raw: "(max-height: 450px)",
        },
        "short-sm": {
          raw: "(max-height: 420px)",
        },
      },
      animation: {
        "pulse-scale": "pulseScale 0.3s ease-in-out",
        "fade-in": "fadeIn 0.2s ease-in-out",
        "dialog-open":
          "dialogOpen 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "dialog-close":
          "dialogClose 200ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },
      keyframes: {
        pulseScale: {
          "0%, 100%": {
            transform: "scale(1)",
          },
          "50%": {
            transform: "scale(1.1)",
          },
        },
        fadeIn: {
          "0%": {
            opacity: "0",
            transform: "scale(0.9)",
          },
          "100%": {
            opacity: "1",
            transform: "scale(1)",
          },
        },
        dialogOpen: {
          "0%": {
            opacity: "0",
            transform: "translate(-50%, -48%) scale(0.96)",
          },
          "100%": {
            opacity: "1",
            transform: "translate(-50%, -50%) scale(1)",
          },
        },
        dialogClose: {
          "0%": {
            opacity: "1",
            transform: "translate(-50%, -50%) scale(1)",
          },
          "100%": {
            opacity: "0",
            transform: "translate(-50%, -48%) scale(0.96)",
          },
        },
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        ["gray-mode"]: {
          "100": "#1a1a1e",
          "200": "#313338",
          "300": "#1E1F22",
          "400": "#121214",
          "500": "#202024",
          "600": "#27272b",
        },
        lilac: {
          100: "#9DABF0",
        },
        ["white-mode"]: {
          "200": "#E3E5E8",
        },
        silver: {
          "100": "#F4F4F5",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [animate, require("tailwindcss-animate")],
} satisfies Config;
