import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./hooks/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        locker: "#8B6BB1",
        "locker-deep": "#6B4F8A",
        "locker-light": "#B89FD4",
        "locker-pale": "#E8D5F5",
        paper: "#FDF6F0",
        "paper-lined": "#EDE8FF",
        "ink-black": "#1A1A2E",
        "hot-pink": "#FF4F8B",
        "pink-soft": "#FFB3D1",
        "washi-purple": "#C4A8E0",
        "washi-pink": "#F4A7C0",
        silver: "#C0C0C0",
        cream: "#FEFEFE",
      },
      fontFamily: {
        display: ["var(--font-display)", "cursive"],
        handwritten: ["var(--font-handwritten)", "cursive"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
};

export default config;
