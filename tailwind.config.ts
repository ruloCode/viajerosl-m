import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sand: "#F7F3EC",
        ink: { DEFAULT: "#17262C", muted: "#5A6663" },
        line: "#E4DDD0",
        coral: {
          DEFAULT: "#C8431A",
          brand: "#E94E1B",
          50: "#FFECE1",
          100: "#FFDED4",
          200: "#FFC1AE",
          300: "#FF9879",
          400: "#F76F49",
          500: "#DB552E",
          600: "#BF3A0D",
          700: "#A31B00",
        },
        turquoise: { DEFAULT: "#00B2AC", ink: "#00736F" },
        ocean: "#264B59",
        sun: "#FDC93A",
        brand: {
          turquoise: "#00B2AC",
          coral: "#E94E1B",
          yellow: "#FDC93A",
          blue: "#264B59",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(44px,6.2vw,80px)", { lineHeight: "1.02", letterSpacing: "0.004em" }],
        h2: ["clamp(34px,4vw,52px)", { lineHeight: "1.08" }],
        h3: ["clamp(24px,2.2vw,30px)", { lineHeight: "1.15" }],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        brand: "16px",
        xl2: "24px",
      },
      maxWidth: { content: "1200px" },
      boxShadow: {
        e1: "0 1px 2px rgba(23,38,44,.06)",
        e2: "0 8px 24px -12px rgba(23,38,44,.18)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.165, 0.84, 0.44, 1)",
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
        standard: "cubic-bezier(0.4, 0, 0.2, 1)",
        "inout-soft": "cubic-bezier(0.65, 0, 0.35, 1)",
        ios: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
