"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { Photo } from "@/components/ui/photo";
import { Icon, type IconName } from "@/components/ui/icons";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import type { ImgKey } from "@/lib/images";

/*
 * Floating photo cards around the hero headline. Each card sits at its own depth: it drifts with
 * the pointer and with scroll by a different amount, so the collage reads as layered space.
 * Purely decorative (aria-hidden); the headline carries the message.
 */

type Card = {
  img: ImgKey;
  /** position and size on wide screens */
  className: string;
  aspect: string;
  rotate: number;
  depth: number;
  chip: { icon: IconName; text: string };
  chipSide?: "left" | "right";
  delay: number;
};

const CARDS: Card[] = [
  { img: "liquidMagenta", className: "left-[3%] top-[9%] w-[165px] 2xl:left-[7%] 2xl:w-[210px]", aspect: "aspect-[4/5]", rotate: -8, depth: 1.2, chip: { icon: "layers", text: "Moodboard · 24" }, delay: 0.5 },
  { img: "concert", className: "left-[7%] top-[57%] w-[180px] 2xl:left-[12%] 2xl:w-[200px]", aspect: "aspect-[4/3]", rotate: 6, depth: 0.7, chip: { icon: "play", text: "Live recap · 0:42" }, chipSide: "right", delay: 0.65 },
  { img: "neonStreet", className: "right-[4%] top-[10%] w-[190px] 2xl:right-[8%] 2xl:w-[210px]", aspect: "aspect-[4/3]", rotate: 7, depth: 0.9, chip: { icon: "heart", text: "+2.4k saves" }, chipSide: "left", delay: 0.58 },
  { img: "projector", className: "right-[6%] top-[57%] w-[175px] 2xl:right-[11%] 2xl:w-[215px]", aspect: "aspect-[4/5]", rotate: -6, depth: 1.4, chip: { icon: "calendar", text: "Premieres Thu 18:00" }, delay: 0.72 },
];

// Narrow screens: a small fanned row under the buttons.
const ROW: { img: ImgKey; rotate: number; y: number }[] = [
  { img: "liquidMagenta", rotate: -9, y: 10 },
  { img: "projector", rotate: 0, y: -6 },
  { img: "concert", rotate: 9, y: 10 },
];

export function Frame({ img, aspect, sizes, children }: { img: ImgKey; aspect: string; sizes: string; children?: ReactNode }) {
  return (
    <div className="group relative rounded-[14px] bg-[#0b0713] p-1.5 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9),0_0_50px_-12px_rgb(168_85_247/0.55)] ring-1 ring-[#a78bfa4d]">
      <div className={`relative overflow-hidden rounded-[10px] ${aspect}`}>
        <Photo name={img} sizes={sizes} eager decorative className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-110" />
        <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(11_7_19/0.55),transparent_50%)]" />
        <span className="absolute inset-0 rounded-[10px] ring-1 ring-inset ring-white/10" />
      </div>
      {children}
    </div>
  );
}

function FloatingCard({ card, px, py, scroll }: { card: Card; px: MotionValue<number>; py: MotionValue<number>; scroll: MotionValue<number> }) {
  const x = useTransform(px, (v) => v * 22 * card.depth);
  const pointerY = useTransform(py, (v) => v * 16 * card.depth);
  const scrollY = useTransform(scroll, [0, 1], [0, -260 * card.depth]);
  const y = useTransform([pointerY, scrollY], ([a, b]: number[]) => a + b);

  return (
    <motion.div className={`pointer-events-auto absolute ${card.className}`} style={{ x, y }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: card.rotate * 2.5, filter: "blur(14px)" }}
        animate={{ opacity: 1, scale: 1, rotate: card.rotate, filter: "blur(0px)" }}
        transition={{ type: "spring", stiffness: 90, damping: 16, delay: card.delay }}
        whileHover={{ scale: 1.06, rotate: card.rotate * 0.3 }}
      >
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5 + card.depth * 2, repeat: Infinity, ease: "easeInOut" }}>
          <Frame img={card.img} aspect={card.aspect} sizes="230px">
            <span
              className={`absolute -bottom-3 ${card.chipSide === "left" ? "-left-4" : "-right-4"} flex items-center gap-1.5 whitespace-nowrap rounded-[8px] bg-[#140c22]/95 px-2.5 py-1.5 font-mono text-[11px] text-[#e9d5ff] shadow-[0_10px_24px_-8px_rgb(0_0_0/0.9)] ring-1 ring-[#a855f766] backdrop-blur`}
            >
              <span className="grid size-[18px] place-items-center rounded-[5px] bg-grad text-white">
                <Icon name={card.chip.icon} size={11} strokeWidth={2.5} />
              </span>
              {card.chip.text}
            </span>
          </Frame>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroCollage({ scroll }: { scroll: MotionValue<number> }) {
  const reduce = usePrefersReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 60, damping: 18 });
  const py = useSpring(rawY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rawX, rawY]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] hidden xl:block">
      {CARDS.map((c) => (
        <FloatingCard key={c.img} card={c} px={px} py={py} scroll={scroll} />
      ))}
    </div>
  );
}

/** The narrow-screen version: three fanned cards that sit in the flow under the call to action. */
export function HeroCollageRow() {
  return (
    <div aria-hidden="true" className="mt-12 flex justify-center xl:hidden">
      {ROW.map((r, i) => (
        <motion.div
          key={r.img}
          className={`w-[30vw] max-w-[170px] ${i === 1 ? "z-10" : ""} ${i === 0 ? "-mr-4" : ""} ${i === 2 ? "-ml-4" : ""}`}
          initial={{ opacity: 0, y: 40, rotate: 0, scale: 0.8 }}
          animate={{ opacity: 1, y: r.y, rotate: r.rotate, scale: 1 }}
          transition={{ type: "spring", stiffness: 110, damping: 16, delay: 0.85 + i * 0.12 }}
        >
          <Frame img={r.img} aspect="aspect-[4/5]" sizes="(min-width: 640px) 170px, 30vw" />
        </motion.div>
      ))}
    </div>
  );
}
