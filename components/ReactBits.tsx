"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";
import { useEffect, useMemo, useState } from "react";

function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 999) * 10000;
  return Number((x - Math.floor(x)).toFixed(8));
}

export function BlobCursor({ color = "#FF4F8B", size = 30 }: { color?: string; size?: number }) {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const move = (event: PointerEvent) => {
      x.set(event.clientX - size / 2);
      y.set(event.clientY - size / 2);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, size, x, y]);

  if (reduce) return null;
  return <motion.div className="pointer-events-none fixed left-0 top-0 z-[9998] hidden rounded-full mix-blend-multiply blur-[1px] md:block" style={{ x, y, width: size, height: size, backgroundColor: color, opacity: 0.45 }} />;
}

export function SplitText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split("\n");
  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="block will-change-transform"
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: delay + index * 0.15, duration: 0.65, ease: [0.2, 0.9, 0.2, 1] }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export function BlurText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <motion.p className={className} initial={{ opacity: 0, filter: "blur(16px)", y: 14 }} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }} transition={{ delay, duration: 0.8 }}>
      {text}
    </motion.p>
  );
}

export function ShinyText({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`bg-[linear-gradient(110deg,currentColor_0%,#fff_35%,currentColor_70%)] bg-[length:220%_100%] bg-clip-text text-transparent animate-[shine_3s_linear_infinite] ${className}`}>{children}</span>;
}

export function GradientText({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`bg-gradient-to-r from-hot-pink via-paper to-pink-soft bg-clip-text text-transparent ${className}`}>{children}</span>;
}

export function RotatingText({ words, className = "", interval = 2000 }: { words: string[]; className?: string; interval?: number }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % words.length), interval);
    return () => window.clearInterval(timer);
  }, [interval, words.length]);

  return (
    <span className={`inline-grid overflow-hidden align-bottom ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span key={words[index]} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.35 }}>
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Ballpit({ count = 60, colors }: { count?: number; colors: string[] }) {
  const balls = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: `${pseudoRandom(i + 1) * 100}%`,
        top: `${pseudoRandom(i + 101) * 100}%`,
        size: 4 + pseudoRandom(i + 201) * 12,
        color: colors[i % colors.length],
        delay: pseudoRandom(i + 301) * 3,
        duration: 5 + pseudoRandom(i + 401) * 5,
      })),
    [colors, count],
  );

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {balls.map((ball) => (
        <motion.span
          key={ball.id}
          className="absolute rounded-full"
          style={{ left: ball.left, top: ball.top, width: ball.size, height: ball.size, backgroundColor: ball.color, willChange: "transform, opacity" }}
          animate={{ y: [0, -24, 0], x: [0, 12, -8, 0], opacity: [0.35, 0.9, 0.35] }}
          transition={{ duration: ball.duration, repeat: Infinity, ease: "easeInOut", delay: ball.delay }}
        />
      ))}
    </div>
  );
}

export function StarBorder({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`relative inline-flex before:absolute before:-inset-1 before:rounded-[inherit] before:bg-[conic-gradient(from_90deg,var(--hot-pink),var(--paper),var(--locker-light),var(--hot-pink))] before:opacity-70 ${className}`}><span className="relative">{children}</span></span>;
}

export function PixelCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`relative transition-transform duration-300 hover:-translate-y-1 before:absolute before:inset-0 before:translate-x-1 before:translate-y-1 before:bg-ink-black/15 ${className}`}><div className="relative">{children}</div></div>;
}

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

export function MagneticButton({ children, className = "", disabled, onClick, type = "button" }: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 15 });
  const springY = useSpring(y, { stiffness: 180, damping: 15 });
  const rotate = useTransform(springX, [-30, 30], [-1.5, 1.5]);

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={className}
      style={{ x: springX, y: springY, rotate, willChange: "transform" }}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
