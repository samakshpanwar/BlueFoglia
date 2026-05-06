"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed left-0 top-0 z-50 h-14 w-full border-b border-locker-light/30 bg-locker/40 px-4 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/bluefoglia-white.png"
            alt="Blue Foglia Publishing"
            width={232}
            height={66}
            priority
            className="h-16 w-auto drop-shadow-sm"
          />
          <span className="font-display text-lg text-paper drop-shadow-sm sm:text-xl">Blue Foglia</span>
        </a>
        <motion.span
          className="rounded-full bg-hot-pink px-3 py-1 font-body text-[11px] font-bold uppercase tracking-wide text-paper"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          Coming Soon
        </motion.span>
      </div>
    </nav>
  );
}
