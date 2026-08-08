/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        abyss: "#050508",
        panel: "#0A0B12",
        ink: "#F8FAFC",
        muted: "#94A3B8",
        cyan: "#06B6D4",
        blue: "#3B82F6",
        violet: "#8B5CF6",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(59,130,246,0.22), 0 18px 70px rgba(6,182,212,0.16)",
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top left, rgba(6,182,212,0.2), transparent 32%), radial-gradient(circle at 85% 20%, rgba(139,92,246,0.16), transparent 28%), linear-gradient(180deg, rgba(10,11,18,0.4), rgba(5,5,8,0.96))",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseSoft: "pulseSoft 6s ease-in-out infinite",
        gridPan: "gridPan 24s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.08)" },
        },
        gridPan: {
          "0%": { backgroundPosition: "0 0, 0 0" },
          "100%": { backgroundPosition: "160px 160px, 0 0" },
        },
      },
    },
  },
  plugins: [],
};
