"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CrownDoodle, DiamondRingDoodle, HeartDoodle, StarDoodle } from "./Doodles";
import WashiTape from "./WashiTape";

export default function Book3D() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto flex min-h-[360px] items-center justify-center md:min-h-[460px]">
      <div className="absolute left-1/2 top-8 z-20 flex -translate-x-1/2 justify-center">
        <span className="text-3xl">📌</span>
      </div>
      <WashiTape color="pink" className="absolute left-[18%] top-20 z-30 h-8 w-28 opacity-80" rotate={-12} />
      <WashiTape color="purple" className="absolute bottom-28 right-[17%] z-30 h-8 w-28 opacity-80" rotate={10} />
      <motion.div className="absolute bottom-9" animate={reduce ? {} : { y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        <DiamondRingDoodle size={68} />
      </motion.div>
      <HeartDoodle className="absolute left-4 top-28 text-hot-pink" size={50} />
      <StarDoodle className="absolute right-6 top-24 text-paper/70" size={44} />

      <motion.div
        className="relative mt-6 h-52 w-36 md:h-72 md:w-52"
        style={{ perspective: 900, transformStyle: "preserve-3d", willChange: "transform" }}
        animate={reduce ? {} : { y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ rotateY: -40 }}
        initial={{ rotateY: -20, rotateX: 5 }}
      >
        <div className="absolute inset-0 rounded-r-md border border-paper/20 bg-locker locker-texture shadow-2xl" style={{ transform: "translateZ(18px)" }}>
          <motion.span
            className="absolute inset-y-0 -left-1 w-16 -skew-x-12 bg-white/30 blur-xl"
            animate={{ x: ["-220%", "220%"], opacity: [0, 0.3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="absolute left-4 top-4 font-handwritten text-[9px] text-paper/50 md:text-xs">A High School Romance</span>
          <CrownDoodle className="absolute left-4 top-10 text-paper/40" color="currentColor" size={34} />
          <HeartDoodle className="absolute right-4 top-12" size={30} />
          <StarDoodle className="absolute bottom-12 left-4 text-pink-soft/70" size={28} />
          <StarDoodle className="absolute bottom-14 right-5 text-paper/50" size={24} />
          <span className="absolute inset-0 flex items-center justify-center font-display text-[7rem] text-paper/30 md:text-[120px]">?</span>
          <span className="absolute bottom-5 left-0 right-0 text-center font-body text-[8px] uppercase tracking-[0.35em] text-paper/40">Blue Foglia</span>
          <span className="absolute inset-3 border border-paper/20" />
        </div>
        <div className="absolute left-0 top-0 h-full w-[35px] rounded-l-md bg-gradient-to-r from-locker-deep to-locker" style={{ transform: "rotateY(90deg) translateZ(-17px)", transformOrigin: "left center" }}>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 whitespace-nowrap font-body text-[7px] tracking-[0.35em] text-paper/60">BLUE FOGLIA</span>
        </div>
        <div className="absolute right-[-16px] top-2 h-[96%] w-6 rounded-r-sm bg-paper" style={{ transform: "rotateY(90deg) translateZ(171px)", backgroundImage: "repeating-linear-gradient(0deg,#FDF6F0 0 4px,#EDE8FF 4px 5px)" }} />
      </motion.div>
      <motion.span className="absolute bottom-12 h-8 w-52 rounded-full bg-black/30 blur-xl" animate={reduce ? {} : { scale: [1, 0.85, 1], opacity: [0.28, 0.18, 0.28] }} transition={{ duration: 4, repeat: Infinity }} />
    </div>
  );
}
