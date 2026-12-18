"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { FAQ as ITEMS } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { Icon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { useGetStarted } from "@/components/providers/get-started";
import type { ImgKey } from "@/lib/images";

const EASE = [0.22, 1, 0.36, 1] as const;
const TEAM: ImgKey[] = ["portraitMaya", "portraitTheo", "portraitAiko"];

/** Accordion: one item open at a time, buttons with aria-expanded, arrow keys move between questions. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const ids = useId();
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const { open: openDialog } = useGetStarted();

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = ITEMS.length;
    let next = -1;
    if (e.key === "ArrowDown") next = (i + 1) % n;
    if (e.key === "ArrowUp") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    btns.current[next]?.focus();
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative isolate overflow-clip border-t border-[#a78bfa26] py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/3 -z-10 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(124_58_237/0.22),transparent)] blur-2xl" />

      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionTag n="11" tone="mint" className="text-charcoal/70">
            FAQ
          </SectionTag>
          <h2 id="faq-title" className="mt-6 font-display text-[clamp(23px,3.6vw,46px)] uppercase leading-[1.35] tracking-display">
            Good
            <br />
            <span className="grad-text">questions.</span>
          </h2>
          <p className="mt-5 max-w-[380px] text-[1.05rem] leading-relaxed text-muted">The things creators ask before moving their work somewhere new.</p>

          {/* still curious card */}
          <div className="relative mt-10 max-w-[400px] overflow-hidden rounded-[16px] p-px">
            <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(140deg,rgb(168_85_247/0.7),rgb(167_139_250/0.12)_40%,rgb(240_171_252/0.5))]" />
            <div className="relative overflow-hidden rounded-[15px] bg-[#0b0713] p-6">
              <div aria-hidden="true" className="absolute inset-0 opacity-25 [mask-image:linear-gradient(to_left,#000,transparent_70%)]">
                <Photo name="nebula" sizes="400px" decorative />
              </div>
              <div className="relative">
                <div className="flex -space-x-2.5">
                  {TEAM.map((t) => (
                    <span key={t} className="relative size-10 overflow-hidden rounded-full ring-2 ring-[#0b0713]">
                      <Photo name={t} sizes="40px" decorative />
                    </span>
                  ))}
                  <span className="relative grid size-10 place-items-center rounded-full bg-grad text-white ring-2 ring-[#0b0713]">
                    <Icon name="message" size={16} />
                  </span>
                </div>
                <p className="mt-5 font-display-wide text-xl leading-tight tracking-tightish">Still have questions?</p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">Join early access and ask the people building CREO directly.</p>
                <div className="mt-5">
                  <Button onClick={() => openDialog()} variant="ink" icon="arrowUpRight">
                    Join early access
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <RevealGroup as="ul" stagger={0.07} className="grid gap-3">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <RevealItem
                as="li"
                key={item.q}
                className={`group/item relative overflow-hidden rounded-[14px] ring-1 transition-[background-color,box-shadow] duration-500 ${
                  isOpen ? "bg-[#120a20] shadow-[0_24px_60px_-30px_rgb(168_85_247/0.8)] ring-[#a855f773]" : "bg-[#0b0713b3] ring-[#a78bfa24] hover:bg-[#0f0919] hover:ring-[#a78bfa47]"
                }`}
              >
                {/* glow + accent rail on the open item */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-[radial-gradient(70%_120%_at_0%_0%,rgb(168_85_247/0.16),transparent_60%)] transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`}
                />
                <span aria-hidden="true" className={`absolute inset-y-4 left-0 w-[3px] origin-top rounded-r bg-grad transition-transform duration-500 ease-[var(--ease-out)] ${isOpen ? "scale-y-100" : "scale-y-0"}`} />
                <h3 className="relative">
                  <button
                    ref={(el) => {
                      btns.current[i] = el;
                    }}
                    type="button"
                    id={`${ids}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${ids}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className="group flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-5 sm:px-6"
                  >
                    <span className={`font-display text-[11px] transition-colors duration-300 ${isOpen ? "text-[#d8b4fe]" : "text-charcoal/35"}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={`flex-1 text-[clamp(1.05rem,1.8vw,1.3rem)] font-semibold leading-snug transition-colors duration-300 ${isOpen ? "text-white" : "text-charcoal/85 group-hover:text-white"}`}>
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`relative grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500 ease-[var(--ease-out)] ${
                        isOpen ? "rotate-180 bg-grad text-white shadow-[0_0_20px_-2px_rgb(168_85_247/0.9)]" : "bg-[#ffffff0a] text-charcoal/70 ring-1 ring-[#a78bfa33] group-hover:ring-[#a855f7]"
                      }`}
                    >
                      <span className="absolute h-[2px] w-3.5 rounded bg-current" />
                      <span className={`absolute h-3.5 w-[2px] rounded bg-current transition-transform duration-500 ease-[var(--ease-out)] ${isOpen ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${ids}-a${i}`}
                      role="region"
                      aria-labelledby={`${ids}-q${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="relative overflow-hidden"
                    >
                      <motion.p
                        className="max-w-2xl px-5 pb-6 pl-[3.25rem] text-[1rem] leading-relaxed text-muted sm:px-6 sm:pl-[3.75rem]"
                        initial={{ y: -8, filter: "blur(4px)" }}
                        animate={{ y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.45, ease: EASE, delay: 0.05 }}
                      >
                        {item.a}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
