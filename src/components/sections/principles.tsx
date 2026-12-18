"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { PRINCIPLES } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { ScrambleNumber, StepReveal } from "@/components/ui/motion-bits";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Principles() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="principles" aria-labelledby="principles-title" className="border-t border-[#a78bfa26] py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionTag n="08" className="text-charcoal/70">
            Principles
          </SectionTag>
          <h2 id="principles-title" className="mt-6 font-display text-[clamp(23px,3.6vw,46px)] uppercase leading-[1.35] tracking-display">
            Your work.
            <br />
            <StepReveal className="grad-text" delay={0.2}>
              Your rules.
            </StepReveal>
          </h2>
          <p className="mt-6 max-w-[380px] text-[1.05rem] leading-relaxed text-muted">The promises CREO is built around, so the tool stays out of the way of the work.</p>
        </Reveal>

        <div ref={listRef} className="relative">
          {/* progress rail: fills as the list scrolls past */}
          <div aria-hidden="true" className="absolute -left-6 top-0 hidden h-full w-[2px] bg-[#a78bfa1f] lg:block">
            <motion.span className="block h-full origin-top bg-grad" style={{ scaleY: fill }} />
          </div>

          <RevealGroup as="ol" stagger={0.14} className="border-t border-[#a78bfa44]">
            {PRINCIPLES.map((p, i) => (
              <RevealItem as="li" key={p.title} className="group relative border-b border-[#a78bfa26]">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-0 bg-[linear-gradient(90deg,rgb(168_85_247/0.12),transparent)] transition-[width] duration-700 ease-[var(--ease-out)] group-hover:w-full"
                />
                <div className="relative grid gap-3 py-8 sm:grid-cols-[110px_1fr] sm:gap-6 sm:py-10">
                  <ScrambleNumber
                    value={String(i + 1).padStart(2, "0")}
                    className="font-display text-[clamp(28px,3.4vw,44px)] leading-none grad-text transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-2"
                  />
                  <div>
                    <h3 className="overflow-hidden font-display-wide text-[clamp(1.4rem,2.4vw,2rem)] leading-tight tracking-tightish">
                      <motion.span
                        className="block"
                        initial={{ y: "105%" }}
                        whileInView={{ y: "0%" }}
                        viewport={{ once: true, amount: 0.9 }}
                        transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
                      >
                        {p.title}
                      </motion.span>
                    </h3>
                    <motion.p
                      className="mt-3 max-w-[560px] leading-relaxed text-muted"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ duration: 0.8, delay: 0.35 }}
                    >
                      {p.body}
                    </motion.p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
