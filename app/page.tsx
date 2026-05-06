"use client";

import { motion } from "framer-motion";
import Book3D from "@/components/Book3D";
import CountdownTimer from "@/components/CountdownTimer";
import { LockerVent, Paperclip, SquiggleDivider, StarDoodle } from "@/components/Doodles";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NotebookPaper from "@/components/NotebookPaper";
import { Ballpit, BlurText, MagneticButton, PixelCard, RotatingText, ShinyText, SplitText, StarBorder } from "@/components/ReactBits";
import WaitlistForm from "@/components/WaitlistForm";
import WashiTape from "@/components/WashiTape";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main id="top" className="overflow-hidden">
      <Navbar />

      <section className="relative flex min-h-screen flex-col items-center justify-center px-4 pb-20 pt-24 text-center">
        <Ballpit count={60} colors={["#FF4F8B", "#8B6BB1", "#C4A8E0", "#FFB3D1", "#FDF6F0"]} />
        <div className="absolute inset-0 bg-locker/50" />
        <LockerVent className="absolute left-4 top-24 opacity-70 md:left-10" />
        <LockerVent className="absolute right-4 top-24 opacity-70 md:right-10" />

        <div className="relative z-10 flex max-w-5xl flex-col items-center">
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
            <WashiTape className="font-handwritten text-lg text-ink-black" rotate={-1}>
              Blue Foglia Publishing Presents
            </WashiTape>
          </motion.div>

          <motion.div className="mt-7" variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.5 }}>
            <PixelCard>
              <NotebookPaper className="px-8 py-5">
                <WashiTape className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 px-0" color="pink" rotate={2} />
                <p className="font-handwritten text-2xl text-ink-black">A High School Romance 🎓</p>
              </NotebookPaper>
            </PixelCard>
          </motion.div>

          <h1 className="mt-8 font-display text-[clamp(4rem,12vw,8rem)] leading-[0.85] text-paper [text-shadow:3px_3px_0_rgba(26,26,46,.30)]">
            <SplitText text={"Something\nIs\nComing."} delay={0.7} />
          </h1>

          <BlurText delay={1.2} text="India's most-loved online romance is getting its glow-up. 📖" className="mt-7 font-handwritten text-2xl text-paper/90 sm:text-3xl" />

          <motion.p className="mt-5 font-body text-base italic text-paper/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            It&apos;s a story of <span className="px-1">—</span>
            <RotatingText words={["first love 💕", "fate ✨", "complications 😅", "lockers & letters 📝", "forever 💍"]} className="font-handwritten text-2xl font-bold text-hot-pink" />
          </motion.p>

          <motion.div className="mt-7 flex flex-wrap justify-center gap-3" variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 1.8 }}>
            {["📚 500K+ Readers", "💜 #1 Romance", "📦 Print Coming Soon"].map((pill) => (
              <span key={pill} className="rounded-full border border-paper/30 bg-paper/20 px-4 py-2 font-body text-xs text-paper backdrop-blur-sm">
                {pill}
              </span>
            ))}
          </motion.div>

          <motion.div className="mt-9" variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 2 }}>
            <StarBorder className="rounded-full">
              <MagneticButton onClick={() => document.getElementById("waitlist")?.scrollIntoView({ behavior: "smooth" })} className="min-h-12 rounded-full bg-hot-pink px-10 py-4 font-display text-lg text-paper shadow-[0_8px_30px_rgba(255,79,139,.4)] transition hover:scale-105">
                <ShinyText>Notify Me First 💌</ShinyText>
              </MagneticButton>
            </StarBorder>
          </motion.div>
        </div>

        <motion.p className="absolute bottom-6 z-10 font-handwritten text-lg text-paper/60" animate={{ y: [0, 8, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
          scroll ↓
        </motion.p>
      </section>

      <section className="relative bg-locker-deep px-5 py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <Book3D />
          <NotebookPaper className="relative px-7 py-10 sm:px-10">
            <WashiTape className="absolute -top-4 left-10 h-8 w-36" rotate={-3} />
            <Paperclip className="absolute -right-2 top-1 rotate-12" />
            <p className="font-handwritten text-xl text-hot-pink">what we know so far... 🔍</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ink-black sm:text-4xl">The story half a million people already love.</h2>
            <p className="mt-5 whitespace-pre-line font-handwritten text-2xl leading-9 text-ink-black/80">
              It started online. It captured hearts.{"\n"}It hit #1 in Indian romance.{"\n"}Now? It&apos;s about to become something{"\n"}you can actually hold. 📚
            </p>
            <SquiggleDivider />
            <div className="space-y-2 font-handwritten text-2xl text-ink-black">
              <p>✅ Already read by 500,000+ readers</p>
              <p>✅ Ranked #1 in Indian romance</p>
              <p>🔜 Physical edition — coming soon</p>
            </div>
            <p className="mt-6 font-handwritten text-lg italic text-ink-black/50">Title reveal coming. Join the waitlist. 💌</p>
          </NotebookPaper>
        </div>
      </section>

      <section className="heart-pattern bg-paper px-5 py-24 text-center">
        <div className="mx-auto max-w-4xl">
          <div className="mb-4 flex items-center justify-center gap-3">
            <StarDoodle color="var(--hot-pink)" size={34} />
            <h2 className="font-display text-4xl text-locker-deep">The wait is almost over...</h2>
            <StarDoodle color="var(--hot-pink)" size={34} />
          </div>
          <p className="mb-12 font-handwritten text-2xl text-locker">Something big drops in:</p>
          <CountdownTimer />
        </div>
      </section>

      <section id="waitlist" className="relative bg-locker-deep px-5 py-24">
        <div className="absolute inset-x-0 top-6 h-8 bg-[repeating-linear-gradient(90deg,transparent_0_32px,rgba(0,0,0,.18)_32px_88px,transparent_88px_112px)] opacity-40" />
        <WaitlistForm />
        <div className="absolute inset-x-0 bottom-6 h-8 bg-[repeating-linear-gradient(90deg,transparent_0_32px,rgba(0,0,0,.18)_32px_88px,transparent_88px_112px)] opacity-40" />
      </section>

      <section className="bg-locker-pale px-5 py-20">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-10 text-center font-display text-3xl text-locker-deep">you&apos;re probably wondering... 🤔</h2>
          <div className="space-y-7">
            {[
              ["which book is this? 👀", "We're keeping that a secret for now 🤫 But we'll say this — if you've spent time on Wattpad, you've probably already read it.", -1],
              ["when is it coming? ⏰", "Very soon. The countdown above isn't lying. Join the waitlist and you'll know the exact minute it drops.", 1.5],
              ["where can I buy it? 🛒", "Online (Amazon, Flipkart) AND in bookstores across India. Physical + digital both. Watch this space. 📦", -0.5],
            ].map(([q, a, rotate]) => (
              <motion.div key={String(q)} whileHover={{ rotate: 0, scale: 1.02 }} className="max-sm:!rotate-0" style={{ rotate: `${rotate}deg` }}>
                <NotebookPaper className="relative px-7 py-6">
                  <WashiTape className="absolute -top-3 left-8 h-6 w-24" color="pink" rotate={-2} />
                  <h3 className="font-handwritten text-2xl font-bold text-ink-black">{q}</h3>
                  <p className="mt-2 font-handwritten text-xl leading-7 text-ink-black/70">{a}</p>
                </NotebookPaper>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
