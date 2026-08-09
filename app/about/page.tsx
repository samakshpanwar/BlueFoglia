"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { HeartDoodle, LeafDoodle, LockerVent, Paperclip, StarDoodle } from "@/components/Doodles";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NotebookPaper from "@/components/NotebookPaper";
import { Ballpit, BlurText, MagneticButton } from "@/components/ReactBits";
import WashiTape from "@/components/WashiTape";

function Keyword({ children, icon }: { children: string; icon: "heart" | "star" }) {
  return (
    <span className="relative inline-flex items-center px-1 font-bold text-locker-deep">
      {children}
      {icon === "heart" ? <HeartDoodle className="absolute -right-5 -top-5 hidden sm:block" size={18} /> : <StarDoodle className="absolute -right-5 -top-5 hidden sm:block text-hot-pink" color="currentColor" size={18} />}
    </span>
  );
}

export default function AboutPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen overflow-hidden bg-locker pt-24">
      <Navbar />

      <section className="relative px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="absolute inset-0 locker-texture" />
        <div className="absolute inset-0 opacity-20">
          <Ballpit count={20} colors={["#FF4F8B", "#8B6BB1", "#C4A8E0", "#FFB3D1", "#FDF6F0"]} />
        </div>
        <LockerVent className="absolute left-4 top-12 opacity-60 md:left-10" />
        <LockerVent className="absolute right-4 top-12 opacity-60 md:right-10" />

        <motion.div
          className="relative z-10 mx-auto max-w-6xl"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.85, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <div className="grid gap-6 md:grid-cols-2">
            <NotebookPaper className="relative min-h-[580px] px-7 py-10 sm:px-10">
              <WashiTape className="absolute -left-2 top-8 h-8 w-28" color="purple" rotate={-10} />
              <WashiTape className="absolute right-10 top-0 h-8 w-32" color="pink" rotate={4} />
              <LeafDoodle className="absolute right-6 top-10" />
              <p className="font-handwritten text-lg text-hot-pink">journal entry 01</p>
              <h1 className="mt-4 max-w-sm font-display text-4xl leading-tight text-locker-deep">The Story Behind the Leaf</h1>
              <BlurText
                delay={0.25}
                className="mt-8 font-handwritten text-[20px] leading-9 text-ink-black"
                text="The name Foglia, meaning 'leaf' in Italian, symbolizes growth, imagination, and new beginnings. It reflects our belief that every story starts as something small and gradually unfolds into something meaningful."
              />
              <div className="mt-10 rounded-2xl border border-hot-pink/20 bg-paper/70 p-5 shadow-sm">
                <p className="font-handwritten text-2xl leading-8 text-ink-black/80">
                  We care about <Keyword icon="star">Atmosphere</Keyword>, emotional texture, and stories that feel like they are still alive after you close the book.
                </p>
              </div>
              <HeartDoodle className="absolute bottom-8 left-8" size={24} />
              <StarDoodle className="absolute bottom-8 right-8 text-locker-light" color="currentColor" size={22} />
            </NotebookPaper>

            <NotebookPaper className="relative min-h-[580px] px-7 py-10 sm:px-10">
              <WashiTape className="absolute left-12 top-0 h-8 w-28" color="pink" rotate={-3} />
              <Paperclip className="absolute right-4 top-5 -rotate-6" size={50} />
              <h2 className="max-w-sm font-display text-4xl leading-tight text-hot-pink">Blue Foglia Publishing</h2>
              <BlurText
                delay={0.4}
                className="mt-7 font-handwritten text-[20px] leading-9 text-ink-black"
                text="Blue Foglia is an independent publishing brand devoted to emotionally rich, beautifully crafted fiction and to stories readers can return to long after the final page."
              />
              <BlurText
                delay={0.55}
                className="mt-6 font-handwritten text-[20px] leading-9 text-ink-black"
                text="At Blue Foglia, we focus on immersive fiction shaped by emotion, heart, and atmosphere, preserving voices, ideas, and experiences in their most authentic form."
              />
              <BlurText
                delay={0.7}
                className="mt-6 font-handwritten text-[20px] leading-9 text-ink-black"
                text="Our approach combines strong storytelling with refined design so every release feels intimate, intentional, and worth holding onto."
              />
              <div className="mt-10 rounded-2xl border border-locker-light/35 bg-paper-lined/50 p-5">
                <p className="font-handwritten text-2xl leading-8 text-ink-black/85">
                  We publish work led by <Keyword icon="heart">Emotion</Keyword>, guided by <Keyword icon="heart">Heart</Keyword>, and finished with a lasting sense of <Keyword icon="star">Atmosphere</Keyword>.
                </p>
              </div>
              <div className="mt-10 flex items-center gap-3">
                <p className="-rotate-2 font-handwritten text-2xl font-bold text-locker-deep">Blue Foglia - stories that stay with you.</p>
                <HeartDoodle size={24} />
              </div>
            </NotebookPaper>
          </div>

          <div className="mt-10 flex justify-center">
            <MagneticButton
              onClick={() => router.push("/")}
              className="flex min-h-12 items-center gap-3 rounded-full border border-silver/70 bg-gradient-to-b from-cream to-silver/70 px-7 py-3 font-body text-sm font-semibold text-ink-black shadow-[0_10px_24px_rgba(26,26,46,.18)]"
            >
              <Paperclip size={24} />
              <span>Back to Mystery</span>
            </MagneticButton>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
