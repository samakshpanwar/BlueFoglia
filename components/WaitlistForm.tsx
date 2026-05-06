"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useEffect, useState } from "react";
import { hasJoinedWaitlist, saveWaitlistEntry } from "@/lib/waitlist";
import { spawnBurst } from "./ClickBurst";
import { CrownDoodle } from "./Doodles";
import { MagneticButton } from "./ReactBits";
import NotebookPaper from "./NotebookPaper";
import WashiTape from "./WashiTape";

export default function WaitlistForm() {
  const [joined, setJoined] = useState(() => hasJoinedWaitlist());

  useEffect(() => {
    if (!joined) return;
    const rect = document.getElementById("waitlist-card")?.getBoundingClientRect();
    if (rect) spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
  }, [joined]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveWaitlistEntry({
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      joinedAt: new Date().toISOString(),
    });
    setJoined(true);
  }

  return (
    <NotebookPaper id="waitlist-card" className="relative mx-auto w-full max-w-md px-7 py-10 sm:px-9">
      <WashiTape color="pink" className="absolute -top-4 left-8 h-8 w-32" rotate={-6} />
      <CrownDoodle className="absolute right-5 top-5 text-locker-deep/40" color="currentColor" size={50} />
      <AnimatePresence mode="wait">
        {joined ? (
          <motion.div key="success" className="text-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
            <div className="text-5xl">🎉</div>
            <h3 className="mt-4 font-display text-3xl text-locker-deep">You&apos;re on the list!</h3>
            <p className="mt-3 font-handwritten text-2xl leading-8 text-ink-black/70">We&apos;ll text as soon as it drops. Stay tuned!</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
            <h2 className="font-display text-3xl text-locker-deep">Be the FIRST to know. 📣</h2>
            <p className="mt-3 font-handwritten text-xl leading-7 text-ink-black/70">Drop your email and we&apos;ll slide into your inbox the moment the title drops. 💌</p>
            <label className="mt-8 block font-handwritten text-lg text-locker" htmlFor="name">name</label>
            <input id="name" name="name" required placeholder="your name ✏️" className="min-h-11 w-full border-0 border-b-2 border-locker/40 bg-transparent py-2 font-handwritten text-2xl text-ink-black outline-none transition-colors placeholder:text-ink-black/35 focus:border-hot-pink" />
            <label className="mt-6 block font-handwritten text-lg text-locker" htmlFor="email">email</label>
            <input id="email" name="email" required type="email" placeholder="your email 📮" className="min-h-11 w-full border-0 border-b-2 border-locker/40 bg-transparent py-2 font-handwritten text-2xl text-ink-black outline-none transition-colors placeholder:text-ink-black/35 focus:border-hot-pink" />
            <MagneticButton className="mt-9 min-h-12 w-full rounded-xl bg-hot-pink py-4 font-display text-lg text-paper shadow-[4px_4px_0_var(--locker-deep)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--locker-deep)]">
              Count Me In! 💜
            </MagneticButton>
          </motion.form>
        )}
      </AnimatePresence>
    </NotebookPaper>
  );
}
