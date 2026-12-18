"use client";

import { motion } from "framer-motion";
import { ROADMAP } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { Button } from "@/components/ui/button";
import { GlowCard } from "@/components/ui/spotlight-card";
import { StepReveal } from "@/components/ui/motion-bits";
import { useGetStarted } from "@/components/providers/get-started";

const EASE = [0.22, 1, 0.36, 1] as const;
const DOT = ["bg-[#a855f7] live-dot", "bg-[#7c3aed]", "bg-[#4c1d95] ring-1 ring-[#a78bfa66]"];

export function Roadmap() {
  const { open } = useGetStarted();
  return (
    <section id="roadmap" aria-labelledby="roadmap-title" className="border-t border-[#a78bfa26] py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionTag n="10" className="text-charcoal/70">
              Roadmap
            </SectionTag>
            <h2 id="roadmap-title" className="mt-6 font-display text-[clamp(23px,4.2vw,53px)] uppercase leading-[1.35] tracking-display">
              Built in
              <br />
              <StepReveal className="grad-text" delay={0.2}>
                the open.
              </StepReveal>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-[400px]">
            <p className="text-[1.05rem] leading-relaxed text-muted">CREO is in early access. Here is where it is heading next. Plans can change as we learn from the creators using it.</p>
          </Reveal>
        </div>

        {/* timeline track: solid where we are, marching dashes toward what is next */}
        <div aria-hidden="true" className="mt-14 hidden grid-cols-3 gap-4 lg:grid">
          {ROADMAP.map((col, i) => (
            <div key={col.stage} className="flex items-center gap-3">
              <motion.span
                className={`relative grid size-4 shrink-0 place-items-center ${i === 0 ? "bg-[#a855f7] live-dot" : "bg-[#0b0713] ring-2 ring-[#a78bfa66]"}`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 380, damping: 16, delay: 0.2 + i * 0.25 }}
              />
              {i === 0 ? (
                <span className="relative h-[2px] flex-1 overflow-hidden bg-[#a78bfa1f]">
                  <motion.span
                    className="absolute inset-0 origin-left bg-grad"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}
                  />
                </span>
              ) : (
                <motion.span
                  className="march-line h-[2px] flex-1 origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.6 + i * 0.25 }}
                />
              )}
              <span className="label text-[10px] text-charcoal/45">{i === 0 ? "You are here" : ""}</span>
            </div>
          ))}
        </div>

        <RevealGroup stagger={0.15} className="mt-6 grid gap-4 lg:grid-cols-3">
          {ROADMAP.map((col, i) => (
            <RevealItem key={col.stage} className="h-full">
              <GlowCard customSize className={`flex h-full flex-col p-7 ${i === 2 ? "opacity-85" : ""}`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-[20px] uppercase leading-none tracking-display">{col.stage}</h3>
                  <span className="label flex items-center gap-2 text-[11px] text-charcoal/55">
                    <span aria-hidden="true" className={`inline-block size-[7px] ${DOT[i]}`} />
                    {col.note}
                  </span>
                </div>
                <RevealGroup as="ul" stagger={0.08} amount={0.4} className="mt-7 grid gap-2">
                  {col.items.map((item) => (
                    <RevealItem
                      as="li"
                      key={item}
                      className={`relative flex items-center gap-3 overflow-hidden rounded-[8px] bg-paper px-4 py-3.5 text-[0.98rem] ring-1 ring-[#a78bfa1f] transition-[box-shadow,transform] duration-300 hover:translate-x-1 hover:ring-[#a855f766] ${
                        i === 1 ? "shimmer" : ""
                      }`}
                    >
                      <span aria-hidden="true" className={`inline-block size-[6px] shrink-0 ${DOT[i]}`} />
                      {item}
                    </RevealItem>
                  ))}
                </RevealGroup>
              </GlowCard>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-10 flex flex-wrap items-center gap-4">
          <Button onClick={() => open()} variant="ink" icon="arrowUpRight">
            Join early access
          </Button>
          <p className="text-sm text-muted">Early members help decide what ships next.</p>
        </Reveal>
      </div>
    </section>
  );
}
