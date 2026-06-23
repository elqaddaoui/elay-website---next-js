import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.5rem", screens: { "2xl": "1440px" } },
    extend: {
      colors: {
        ink: { DEFAULT: "#0A1418", 50: "#F4F7F8", 900: "#070F12", 950: "#040A0C" },
        teal: { DEFAULT: "#1F3640", deep: "#15252C", soft: "#2A4955" },
        elay: {
          pink: "#FF3D8B",
          orange: "#FF8A3D",
          yellow: "#FFD23D",
          green: "#3DD68C",
          cyan: "#3DD6E5",
          blue: "#5B6CFF",
          purple: "#A855F7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "serif"],
        mono: ["var(--font-mono)", "ui-monospace"],
      },
      backgroundImage: {
        "elay-gradient":
          "linear-gradient(110deg,#FF3D8B 0%,#FF8A3D 18%,#FFD23D 36%,#3DD68C 56%,#3DD6E5 74%,#5B6CFF 90%,#A855F7 100%)",
        "grid-fade":
          "radial-gradient(ellipse at center, transparent 0%, #0A1418 75%), linear-gradient(#1F36401a 1px, transparent 1px), linear-gradient(90deg, #1F36401a 1px, transparent 1px)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        shimmer: { "0%": { backgroundPosition: "200% 0" }, "100%": { backgroundPosition: "-200% 0" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 3s linear infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
