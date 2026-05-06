"use client";

import { animate } from "framer-motion";
import { useEffect } from "react";

const doodles = ["❤️", "💜", "⭐", "✨", "💫", "🌸", "💍", "✏️"];

export function spawnBurst(x: number, y: number, count = 6) {
  requestAnimationFrame(() => {
    Array.from({ length: count }).forEach((_, index) => {
      const el = document.createElement("span");
      const angle = (Math.PI * 2 * index) / count + Math.random() * 0.7;
      const distance = 30 + Math.random() * 48;
      el.textContent = doodles[Math.floor(Math.random() * doodles.length)];
      el.style.cssText = [
        "position:fixed",
        `left:${x}px`,
        `top:${y}px`,
        "z-index:10000",
        "pointer-events:none",
        "font-size:18px",
        "will-change:transform,opacity",
        "transform:translate(-50%,-50%)",
      ].join(";");
      document.body.appendChild(el);
      animate(
        el,
        {
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance - 54,
          scale: [1.5, 0],
          opacity: [1, 0],
        },
        { duration: 0.7, ease: "easeOut" },
      ).then(() => el.remove());
    });
  });
}

export default function ClickBurst() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => spawnBurst(event.clientX, event.clientY);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
