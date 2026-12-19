/** @type {import('tailwindcss').Config} */

/** A color role stored as OKLCH channels in styles/globals.css. */
const role = (name) => `oklch(var(--${name}) / <alpha-value>)`;

module.exports = {
  // next-themes puts .dark on <html> from the visitor's pick (light default);
  // the tokens swap in styles/globals.css.
  darkMode: "class",
  // `hover:` only applies where the pointer can hover, so a tap on a phone
  // doesn't leave a button stuck in its hover state.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: role("background"),
        foreground: role("foreground"),
        card: {
          DEFAULT: role("card"),
          foreground: role("card-foreground"),
        },
        popover: {
          DEFAULT: role("popover"),
          foreground: role("popover-foreground"),
        },
        primary: {
          DEFAULT: role("primary"),
          foreground: role("primary-foreground"),
        },
        secondary: {
          DEFAULT: role("secondary"),
          foreground: role("secondary-foreground"),
        },
        muted: {
          DEFAULT: role("muted"),
          foreground: role("muted-foreground"),
        },
        accent: {
          DEFAULT: role("accent"),
          foreground: role("accent-foreground"),
        },
        destructive: {
          DEFAULT: role("destructive"),
          foreground: role("destructive-foreground"),
        },
        border: role("border"),
        input: role("input"),
        ring: role("ring"),
      },
      // One radius scale: 6px chips and slots, 12px controls, 16px panels.
      borderRadius: {
        sm: "0.375rem",
        md: "0.375rem",
        lg: "0.75rem",
        xl: "0.75rem",
        "2xl": "1rem",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
        "in-out": "var(--ease-in-out)",
      },
      keyframes: {
        // A result row or panel arriving.
        "rise-in": {
          from: { opacity: "0", transform: "translateY(6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fade: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        // A button label swapping state (Salin -> Tersalin).
        "swap-in": {
          from: { opacity: "0", transform: "scale(0.9)", filter: "blur(2px)" },
          to: { opacity: "1", transform: "scale(1)", filter: "blur(0)" },
        },
        // A friendly hello: the hand swings back and forth, then rests.
        wave: {
          "0%,100%": { transform: "rotate(0deg)" },
          "15%": { transform: "rotate(22deg)" },
          "30%": { transform: "rotate(-10deg)" },
          "45%": { transform: "rotate(20deg)" },
          "60%": { transform: "rotate(-6deg)" },
          "75%": { transform: "rotate(12deg)" },
        },
        // The corner bubble's hand: one quick wave, then a rest, on repeat.
        "wave-idle": {
          "0%,30%,100%": { transform: "rotate(0deg)" },
          "5%": { transform: "rotate(22deg)" },
          "10%": { transform: "rotate(-10deg)" },
          "15%": { transform: "rotate(20deg)" },
          "20%": { transform: "rotate(-6deg)" },
          "25%": { transform: "rotate(12deg)" },
        },
        // An underline drawn from left to right.
        "draw-x": {
          from: { clipPath: "inset(-2px 100% -2px -2px)" },
          to: { clipPath: "inset(-2px)" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "rise-in": "rise-in var(--duration-base) var(--ease-out) both",
        fade: "fade var(--duration-base) var(--ease-out) both",
        "swap-in": "swap-in var(--duration-fast) var(--ease-out) both",
        "caret-blink": "caret-blink 1.1s ease-out infinite",
        wave: "wave 1.2s ease-in-out 300ms 2 both",
        "draw-x": "draw-x 700ms var(--ease-in-out) 450ms both",
        "wave-idle": "wave-idle 4s ease-in-out 600ms infinite",
        "accordion-down": "accordion-down 200ms var(--ease-out)",
        "accordion-up": "accordion-up 160ms var(--ease-out)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
