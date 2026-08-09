"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

function NavLink({ href, label, accent, current = false }: { href: string; label: string; accent?: string; current?: boolean }) {
  return (
    <Link href={href} className="group relative flex items-center gap-1 font-body text-[14px] text-paper transition-colors hover:text-paper">
      <span>{label}</span>
      {accent ? <span aria-hidden>{accent}</span> : null}
      <svg
        viewBox="0 0 84 12"
        className={`pointer-events-none absolute -bottom-2 left-0 h-3 w-full text-hot-pink transition duration-300 ${current ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"}`}
        fill="none"
        aria-hidden
      >
        <path d="M2 8c14 3 25-3 37 0 11 2 22-2 43 0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 z-50 h-14 w-full border-b border-locker-light/30 bg-locker/40 px-4 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/bluefoglia-white.png"
            alt="Blue Foglia Publishing"
            width={232}
            height={66}
            priority
            className="h-16 w-auto drop-shadow-sm"
          />
          <span className="font-display text-lg text-paper drop-shadow-sm sm:text-xl">Blue Foglia</span>
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          <NavLink href="/" label="Home" current={pathname === "/"} />
          <NavLink href="/about" label="About" accent="✏️" current={pathname === "/about"} />
          <motion.span
            className="rounded-full bg-hot-pink px-3 py-1 font-body text-[11px] font-bold uppercase tracking-wide text-paper"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          >
            Coming Soon
          </motion.span>
        </div>
      </div>
    </nav>
  );
}
