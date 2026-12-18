"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Icon, type IconName } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import { useGetStarted } from "@/components/providers/get-started";
import type { ImgKey } from "@/lib/images";
import { Frame } from "./hero-collage";

const EASE = [0.22, 1, 0.36, 1] as const;

// Photo cards floating at the panel's edges (wide screens only).
const TILES: { img: ImgKey; className: string; rotate: number; delay: number }[] = [
  { img: "fluid3d", className: "left-[4%] top-[12%] w-[150px]", rotate: -10, delay: 0.2 },
  { img: "dj", className: "left-[7%] bottom-[10%] w-[130px]", rotate: 7, delay: 0.35 },
  { img: "tokyoDusk", className: "right-[5%] top-[10%] w-[140px]", rotate: 9, delay: 0.28 },
  { img: "inkCloud", className: "right-[7%] bottom-[12%] w-[155px]", rotate: -6, delay: 0.42 },
];

const PROMISES: { icon: IconName; text: string }[] = [
  { icon: "check", text: "Free plan, no card needed" },
  { icon: "clock", text: "Set up in minutes" },
  { icon: "folder", text: "Your work stays yours" },
];

export function FinalCta() {
  const { open } = useGetStarted();
  return (
    <section id="join" aria-labelledby="cta-title" className="relative isolate overflow-clip px-4 py-24 sm:px-8 sm:py-32">
      <motion.div
        className="spin-border relative mx-auto max-w-[1240px] rounded-[30px] shadow-[0_60px_140px_-50px_rgb(168_85_247/0.75)]"
        initial={{ opacity: 0, y: 60, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: EASE }}
      >
        <div className="relative isolate overflow-hidden rounded-[28.5px] bg-[#07040d] px-5 py-20 text-center sm:px-10 sm:py-28 lg:py-32">
          {/* backdrop: aurora photo, violet light, dot grid */}
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute inset-0 opacity-45">
              <Photo name="auroraSnow" sizes="(min-width: 1280px) 1240px, 100vw" decorative />
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,rgb(7_4_13/0.35),rgb(7_4_13/0.92)_75%)]" />
            <div className="absolute left-1/2 top-1/2 size-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(124_58_237/0.45),transparent)] blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(rgb(216_180_254/0.14)_1px,transparent_1px)] bg-[size:18px_18px] [mask-image:radial-gradient(50%_60%_at_50%_50%,#000,transparent)]" />
          </div>

          {/* floating photo cards */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
            {TILES.map((t) => (
              <motion.div
                key={t.img}
                className={`absolute ${t.className}`}
                initial={{ opacity: 0, scale: 0.6, rotate: t.rotate * 2.5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: t.rotate }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.3 + t.delay }}
              >
                <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 6 + t.delay * 6, repeat: Infinity, ease: "easeInOut" }}>
                  <Frame img={t.img} aspect="aspect-[4/5]" sizes="160px" />
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.p
            className="mx-auto inline-flex items-center gap-2.5 rounded-full bg-[#ffffff0d] py-1.5 pl-2 pr-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#e9d5ff] ring-1 ring-[#a855f759] backdrop-blur"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          >
            <span className="flex items-center gap-1.5 rounded-full bg-[#22c55e1f] px-2 py-0.5 text-[#86efac]">
              <span aria-hidden="true" className="live-dot size-[7px] rounded-full bg-[#22c55e]" />
              Open
            </span>
            Early access
          </motion.p>

          <motion.h2
            id="cta-title"
            className="mx-auto mt-8 max-w-[900px] font-display text-[clamp(20px,4.4vw,58px)] uppercase leading-[1.4] [text-shadow:0_4px_40px_rgb(0_0_0/0.8)]"
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
          >
            <span className="grad-text">Make room</span>
            <br />
            for more creativity.
          </motion.h2>
          <motion.p
            className="mx-auto mt-7 max-w-[520px] text-[1.05rem] leading-relaxed text-charcoal/80"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
          >
            Bring your creative world together. Plan better, create freely and keep growing.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-0"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
          >
            <Button onClick={() => open()} variant="ink" icon="arrowUpRight" size="lg">
              Get started with CREO
            </Button>
            <Button href="#pricing" variant="ghost" size="lg">
              See pricing
            </Button>
          </motion.div>

          <motion.ul
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-charcoal/70"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.75 } } }}
          >
            {PROMISES.map((p) => (
              <motion.li
                key={p.text}
                className="flex items-center gap-2"
                variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
              >
                <span className="grid size-6 place-items-center rounded-full bg-[#a855f726] text-[#d8b4fe]">
                  <Icon name={p.icon} size={12} strokeWidth={2.5} />
                </span>
                {p.text}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </section>
  );
}
