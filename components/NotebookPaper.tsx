import type { ComponentPropsWithoutRef } from "react";

type NotebookPaperProps = ComponentPropsWithoutRef<"div">;

export default function NotebookPaper({ children, className = "", style, ...props }: NotebookPaperProps) {
  return (
    <div
      {...props}
      className={`relative overflow-visible bg-paper text-ink-black shadow-[0_4px_15px_rgba(0,0,0,0.1)] ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(255,79,139,.3) 0 2px, transparent 2px), repeating-linear-gradient(0deg, transparent 0 27px, rgba(255,79,139,.10) 27px 28px)",
        backgroundPosition: "26px 0, 0 0",
        clipPath: "polygon(0 0,100% 0,100% calc(100% - 12px),96% 100%,91% calc(100% - 8px),86% 100%,80% calc(100% - 11px),72% 100%,66% calc(100% - 8px),58% 100%,50% calc(100% - 10px),43% 100%,35% calc(100% - 7px),28% 100%,21% calc(100% - 10px),14% 100%,8% calc(100% - 7px),0 100%)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
