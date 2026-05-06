import type { CSSProperties, ReactNode } from "react";

type WashiTapeProps = {
  children?: ReactNode;
  className?: string;
  color?: "purple" | "pink";
  rotate?: number;
  style?: CSSProperties;
};

export default function WashiTape({ children, className = "", color = "purple", rotate = -2, style }: WashiTapeProps) {
  const bg = color === "pink" ? "bg-washi-pink/80" : "bg-washi-purple/80";
  return (
    <div
      className={`${bg} relative inline-flex min-h-7 items-center justify-center px-4 py-1 text-center shadow-sm before:absolute before:inset-0 before:bg-[repeating-linear-gradient(45deg,rgba(255,255,255,.24)_0_6px,transparent_6px_12px)] ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
    >
      <span className="relative z-10">{children}</span>
    </div>
  );
}
