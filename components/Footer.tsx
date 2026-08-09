import Image from "next/image";
import { HeartDoodle, StarDoodle } from "./Doodles";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink-black px-6 py-10 text-center">
      <HeartDoodle className="absolute left-[18%] top-6 text-paper/10" color="currentColor" size={34} />
      <StarDoodle className="absolute left-1/2 top-5 text-paper/10" color="currentColor" size={32} />
      <HeartDoodle className="absolute right-[18%] top-6 text-paper/10" color="currentColor" size={34} />
      <div className="mx-auto flex w-fit flex-col items-center justify-center gap-2">
        <Image
          src="/bluefoglia-white.png"
          alt="Blue Foglia Publishing"
          width={300}
          height={88}
          className="h-[82px] w-auto"
        />
        <h2 className="font-display text-3xl text-paper">Blue Foglia</h2>
      </div>
      <p className="mt-2 font-handwritten text-lg italic text-paper/50">New Delhi, India · Est. 2025</p>
      <div className="mt-6 flex justify-center gap-3 font-body text-xs text-hot-pink/70">
        <a href="https://www.instagram.com/bluefoglia?igsh=aDdqdGVtdDc5cWRz&utm_source=qr" target="_blank" rel="noreferrer" className="transition hover:text-hot-pink">
          Instagram
        </a>
      </div>
      <p className="mt-6 font-body text-[11px] text-paper/20">© 2025 Blue Foglia Publishing. All rights reserved.</p>
    </footer>
  );
}
