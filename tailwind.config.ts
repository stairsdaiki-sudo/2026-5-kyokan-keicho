import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FBF7F1",
          100: "#F7F0E6",
          200: "#F1E6D5",
          300: "#E8D6BD",
        },
        beige: {
          400: "#D7B894",
          500: "#C9A37A",
          600: "#B7895C",
          700: "#9A6E45",
        },
        ink: {
          900: "#3B2E22",
          800: "#4B3A2A",
          700: "#5B4632",
          600: "#6E5A45",
          500: "#8A7560",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-noto-sans-jp)",
          "Hiragino Sans",
          "Yu Gothic",
          "Meiryo",
          "system-ui",
          "sans-serif",
        ],
        serif: [
          "var(--font-noto-serif-jp)",
          "Hiragino Mincho ProN",
          "Yu Mincho",
          "serif",
        ],
      },
      boxShadow: {
        soft: "0 10px 40px -15px rgba(155, 110, 70, 0.18)",
        warm: "0 20px 60px -20px rgba(155, 110, 70, 0.25)",
      },
      backgroundImage: {
        "warm-gradient":
          "linear-gradient(135deg, #FBF7F1 0%, #F7F0E6 50%, #F1E6D5 100%)",
        "soft-radial":
          "radial-gradient(ellipse at top right, rgba(231,201,158,0.35), transparent 60%)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out both",
        "fade-in": "fadeIn 1s ease-out both",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
