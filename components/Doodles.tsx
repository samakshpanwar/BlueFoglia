import type { CSSProperties, ReactNode } from "react";

type DoodleProps = {
  className?: string;
  style?: CSSProperties;
  color?: string;
  size?: number;
};

export function DoodleReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`pointer-events-none absolute hidden md:block ${className}`}>{children}</span>;
}

export function CrownDoodle({ className = "", color = "currentColor", size = 58, style }: DoodleProps) {
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 58 36" fill="none" className={className} style={style} aria-hidden>
      <path d="M6 29 10 9l13 12 7-17 8 17L50 9l3 20H6Z" stroke={color} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M8 32h44" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function HeartDoodle({ className = "", color = "var(--hot-pink)", size = 44, style }: DoodleProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" className={className} style={style} aria-hidden>
      <path d="M22 35S8 27 8 16.7C8 11 15.3 8.6 22 16c6.7-7.4 14-5 14 0.7C36 27 22 35 22 35Z" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5 4" />
    </svg>
  );
}

export function StarDoodle({ className = "", color = "currentColor", size = 42, style }: DoodleProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 42 42" fill="none" className={className} style={style} aria-hidden>
      <path d="M21 3c2.5 10 5 15.5 18 18-13 2.5-15.5 8-18 18C18.5 29 16 23.5 3 21 16 18.5 18.5 13 21 3Z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      <path d="M31 5v8M27 9h8" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LeafDoodle({ className = "", color = "var(--washi-purple)", size = 56, style }: DoodleProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" className={className} style={style} aria-hidden>
      <path d="M42 11c-17 1-28 9-31 24-1 7 2 12 8 14 15 4 29-14 23-38Z" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 38c7-8 13-13 21-18M27 31c-1 4-1 8 1 12" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function DiamondRingDoodle({ className = "", size = 84, style }: DoodleProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 84 84" fill="none" className={className} style={style} aria-hidden>
      <circle cx="42" cy="51" r="22" stroke="var(--silver)" strokeWidth="5" />
      <path d="M30 24h24l-7 13H37L30 24Z" fill="var(--cream)" stroke="var(--silver)" strokeWidth="3" />
      <path d="M34 24 42 37l8-13M22 20l-6-6M61 20l7-6M42 13V5" stroke="var(--hot-pink)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function LockerVent({ className = "" }: { className?: string }) {
  return (
    <div className={`flex w-28 flex-col gap-2 ${className}`} aria-hidden>
      {[0, 1, 2].map((item) => (
        <span key={item} className="h-2 rounded-full bg-locker-deep/70 shadow-inner" />
      ))}
    </div>
  );
}

export function Paperclip({ className = "", size = 54 }: DoodleProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 54 54" fill="none" className={className} aria-hidden>
      <path d="M18 31 31 18c4-4 11 2 7 7L22 41c-6 6-16-3-9-10l18-18c8-8 21 4 12 13L27 42" stroke="var(--silver)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SquiggleDivider() {
  return (
    <svg viewBox="0 0 260 22" className="my-5 h-6 w-full" fill="none" aria-hidden>
      <path d="M4 12c18-18 31 18 49 0s31 18 49 0 31 18 49 0 31 18 49 0 31 18 56 0" stroke="var(--hot-pink)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
