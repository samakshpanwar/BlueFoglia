"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useEffect, useState } from "react";
import { saveWaitlistEntry } from "@/lib/waitlist";
import { spawnBurst } from "./ClickBurst";
import { CrownDoodle } from "./Doodles";
import { MagneticButton } from "./ReactBits";
import NotebookPaper from "./NotebookPaper";
import WashiTape from "./WashiTape";

export default function WaitlistForm() {
  const [joined, setJoined] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!joined) return;
    const rect = document.getElementById("waitlist-card")?.getBoundingClientRect();
    if (rect) spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
  }, [joined]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const entry = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      joinedAt: new Date().toISOString(),
    };

    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: entry.name,
          email: entry.email,
        }),
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new Error(result?.message || "We could not register you right now. Please try again.");
      }

      saveWaitlistEntry(entry);
      setJoined(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "We could not register you right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <NotebookPaper id="waitlist-card" className="relative mx-auto w-full max-w-md px-7 py-10 sm:px-9">
      <WashiTape color="pink" className="absolute -top-4 left-8 h-8 w-32" rotate={-6} />
      <CrownDoodle className="absolute right-5 top-5 text-locker-deep/40" color="currentColor" size={50} />
      <AnimatePresence mode="wait">
        {joined ? (
          <motion.div key="success" className="text-center" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
            <div className="text-5xl" aria-hidden>
              &#127881;
            </div>
            <h3 className="mt-4 font-display text-3xl text-locker-deep">You&apos;re on the list!</h3>
            <p className="mt-3 font-handwritten text-2xl leading-8 text-ink-black/70">We&apos;ll email you as soon as it drops. Stay tuned!</p>
            <MagneticButton
              type="button"
              onClick={() => {
                setError("");
                setJoined(false);
              }}
              className="mt-8 min-h-11 rounded-xl bg-hot-pink px-6 py-3 font-display text-base text-paper shadow-[3px_3px_0_var(--locker-deep)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_var(--locker-deep)]"
            >
              Add another email
            </MagneticButton>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
            <h2 className="font-display text-3xl text-locker-deep">Be the FIRST to know. &#128227;</h2>
            <p className="mt-3 font-handwritten text-xl leading-7 text-ink-black/70">Drop your email and we&apos;ll slide into your inbox the moment the title drops. &#128140;</p>
            <label className="mt-8 block font-handwritten text-lg text-locker" htmlFor="name">
              name
            </label>
            <input id="name" name="name" required placeholder="your name" className="min-h-11 w-full border-0 border-b-2 border-locker/40 bg-transparent py-2 font-handwritten text-2xl text-ink-black outline-none transition-colors placeholder:text-ink-black/35 focus:border-hot-pink" />
            <label className="mt-6 block font-handwritten text-lg text-locker" htmlFor="email">
              email
            </label>
            <input id="email" name="email" required type="email" placeholder="your email" className="min-h-11 w-full border-0 border-b-2 border-locker/40 bg-transparent py-2 font-handwritten text-2xl text-ink-black outline-none transition-colors placeholder:text-ink-black/35 focus:border-hot-pink" />
            {error ? (
              <p className="mt-6 rounded-lg bg-hot-pink/10 px-4 py-3 font-handwritten text-xl leading-6 text-locker-deep" role="alert">
                {error}
              </p>
            ) : null}
            <MagneticButton
              type="submit"
              disabled={isSubmitting}
              className="mt-9 min-h-12 w-full rounded-xl bg-hot-pink py-4 font-display text-lg text-paper shadow-[4px_4px_0_var(--locker-deep)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--locker-deep)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Count Me In! \u2665"}
            </MagneticButton>
          </motion.form>
        )}
      </AnimatePresence>
    </NotebookPaper>
  );
}
