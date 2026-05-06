"use client";

import { AnimatePresence, motion } from "framer-motion";
import { memo } from "react";
import useCountdown from "@/hooks/useCountdown";
import { DiamondRingDoodle } from "./Doodles";
import NotebookPaper from "./NotebookPaper";
import WashiTape from "./WashiTape";

const tilts = [-2, 1, -1, 2];

function TimerBox({ value, label, index }: { value: number; label: string; index: number }) {
  return (
    <NotebookPaper className="relative flex h-20 w-16 flex-col items-center justify-center px-2 pt-3 sm:h-24 sm:w-20" style={{ transform: `rotate(${tilts[index]}deg)` }}>
      <WashiTape color={index % 2 ? "pink" : "purple"} className="absolute -top-3 left-1/2 h-5 w-12 -translate-x-1/2 px-0" rotate={tilts[index] * -1} />
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          className="font-display text-3xl leading-none text-locker-deep sm:text-5xl"
          initial={{ rotateX: 90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: -90, opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          {String(value).padStart(2, "0")}
        </motion.span>
      </AnimatePresence>
      <span className="mt-1 font-handwritten text-[11px] uppercase text-hot-pink">{label}</span>
    </NotebookPaper>
  );
}

function CountdownTimer() {
  const parts = useCountdown();
  const values = [
    ["days", parts.days],
    ["hours", parts.hours],
    ["mins", parts.mins],
    ["secs", parts.secs],
  ] as const;

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:justify-center">
        {values.map(([label, value], index) => <TimerBox key={label} value={value} label={label} index={index} />)}
      </div>
      <DiamondRingDoodle className="mt-12" size={82} />
      <p className="font-handwritten text-xl italic text-locker">something sparkly this way comes 💍</p>
    </div>
  );
}

export default memo(CountdownTimer);
