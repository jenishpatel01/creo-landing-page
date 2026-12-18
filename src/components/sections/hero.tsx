"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { PredictiveArc } from "@/components/backgrounds/predictive-arc";
import { Button } from "@/components/ui/button";
import { useGetStarted } from "@/components/providers/get-started";
import { HeroCollage, HeroCollageRow } from "./hero-collage";

const EASE = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay, className = "" }: { children: ReactNode; delay: number; className?: string }) {
  return (
    <span className={`block overflow-hidden py-[0.08em] ${className}`}>
      <motion.span className="block" initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 0.9, ease: EASE, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { open } = useGetStarted();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const arcY = useTransform(scrollYProgress, [0, 1], [0, 160]);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(125svh,860px)] flex-col items-center justify-center overflow-clip px-5 pb-[18svh] pt-[120px] text-center"
    >
      <motion.div className="absolute inset-0 -z-10" style={{ y: arcY }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, ease: "easeOut" }}>
        <PredictiveArc />
      </motion.div>
      <HeroCollage scroll={scrollYProgress} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[22%] bg-[linear-gradient(transparent,var(--cream))]" />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="flex flex-col items-center">
        <motion.p
          className="mb-7 font-[family-name:var(--font-tag)] text-[19px] leading-none tracking-wide text-[#c4b5fd]"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
        >
          [ CREO · the creator workspace ]
        </motion.p>
        <h1 id="hero-title" className="font-display uppercase leading-[1.35]">
          <Line delay={0.2} className="text-[clamp(28px,6.2vw,84px)]">
            <span className="grad-text">Your ideas.</span>
          </Line>
          <Line delay={0.34} className="text-[clamp(17px,4.3vw,58px)]">
            Deserve an audience.
          </Line>
        </h1>
        <motion.p
          className="mt-6 max-w-[560px] text-[17px] leading-relaxed text-charcoal [text-shadow:0_1px_12px_#000] sm:text-[19px]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
        >
          Everything you create, plan and grow. One creative space built for the way you work.
        </motion.p>
        <motion.div
          className="mt-7 flex flex-col items-center gap-2 sm:flex-row sm:gap-0"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
        >
          <Button onClick={() => open()} variant="ink" icon="arrowUpRight">
            Start creating
          </Button>
          <Button href="#product" variant="ghost" icon="arrowRight">
            Explore CREO
          </Button>
        </motion.div>
        <HeroCollageRow />
      </motion.div>

      <motion.a
        href="#story"
        className="label absolute inset-x-0 top-[calc(max(100svh,720px)-52px)] mx-auto w-fit animate-bob px-3 py-1 text-[11px] tracking-[3px] text-[#c4b5fd]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
      >
        Scroll ↓
      </motion.a>
    </section>
  );
}
