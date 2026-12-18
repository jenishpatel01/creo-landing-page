"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { DAY_IN_CREO } from "@/lib/content";
import { getGsap } from "@/lib/gsap";
import { Reveal } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { Icon } from "@/components/ui/icons";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Photo } from "@/components/ui/photo";
import { StepReveal } from "@/components/ui/motion-bits";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * A sample day as a horizontal timeline. On wide screens (with motion allowed) the section pins,
 * vertical scrolling moves the cards sideways, a clock follows along and the current card is in focus.
 * Elsewhere the cards simply stack.
 */
export function DayInCreo() {
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const pin = pinRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    const tip = tipRef.current;
    if (!pin || !viewport || !track || !bar || !tip) return;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      setPinned(true);
      // Travel until the last card meets the right padding edge (the track starts after the left padding).
      const dist = () => {
        const cs = getComputedStyle(viewport);
        const inner = viewport.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        return Math.max(0, track.scrollWidth - inner);
      };
      const n = DAY_IN_CREO.length;
      let last = -1;
      gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            bar.style.transform = `scaleX(${p.toFixed(3)})`;
            tip.style.left = `${(p * 100).toFixed(2)}%`;
            const idx = Math.min(n - 1, Math.round(p * (n - 1)));
            if (idx !== last) {
              last = idx;
              setActive(idx);
            }
          },
        },
      });
      return () => {
        setPinned(false);
        setActive(0);
      };
    });
    return () => mm.revert();
  }, []);

  const now = DAY_IN_CREO[active];

  return (
    <section id="day" aria-labelledby="day-title" className="border-t border-[#a78bfa26]">
      <div ref={pinRef} className="flex flex-col justify-center py-24 sm:py-32 lg:h-svh lg:py-0">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionTag n="05" className="text-charcoal/70">
                A day in CREO
              </SectionTag>
              <h2 id="day-title" className="mt-6 font-display text-[clamp(23px,4.2vw,53px)] uppercase leading-[1.35] tracking-display">
                One day.
                <br />
                <StepReveal className="grad-text" delay={0.2}>
                  One place.
                </StepReveal>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="max-w-[380px]">
              {pinned && (
                <p aria-hidden="true" className="mb-4 flex items-baseline gap-3">
                  <span className="label text-[11px] text-charcoal/50">Now</span>
                  <span className="relative inline-block h-[34px] overflow-hidden whitespace-nowrap font-display text-[26px] leading-[34px] text-[#d8b4fe]">
                    {/* invisible sizer: the box is always as wide as a full HH:MM */}
                    <span className="invisible">00:00</span>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span key={now.time} className="absolute left-0 top-0" initial={{ y: 34 }} animate={{ y: 0 }} exit={{ y: -34 }} transition={{ duration: 0.35, ease: EASE }}>
                        {now.time}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="label text-[11px] text-[#c4b5fd]">{now.step}</span>
                </p>
              )}
              <p className="text-[1.05rem] leading-relaxed text-muted">A sample day with an illustrator, from the first idea to the evening review. Written to show how the pieces fit together.</p>
            </Reveal>
          </div>

          <div aria-hidden="true" className="relative mt-10 hidden h-[3px] bg-[#a78bfa1f] lg:block">
            <span ref={barRef} className="block h-full origin-left scale-x-0 bg-grad" />
            <span ref={tipRef} className="absolute left-0 top-1/2 size-[9px] -translate-x-1/2 -translate-y-1/2 bg-[#e9d5ff] shadow-[0_0_14px_3px_rgb(168_85_247/0.8)]" />
            {DAY_IN_CREO.map((d, i) => (
              <span
                key={d.time}
                className={`absolute top-1/2 size-[5px] -translate-x-1/2 -translate-y-1/2 transition-colors duration-300 ${i <= active ? "bg-[#d8b4fe]" : "bg-[#a78bfa55]"}`}
                style={{ left: `${(i / (DAY_IN_CREO.length - 1)) * 100}%` }}
              />
            ))}
          </div>
        </div>

        <div ref={viewportRef} className="mx-auto mt-10 w-full max-w-[1240px] overflow-hidden px-5 sm:px-8 lg:mt-12 lg:max-w-none lg:px-[max(2rem,calc((100vw-1240px)/2+2rem))]">
          <ol ref={trackRef} className="grid gap-4 sm:grid-cols-2 lg:flex lg:w-max lg:gap-5">
            {DAY_IN_CREO.map((d, i) => {
              const focus = !pinned || i === active;
              return (
                <li key={d.time} className="lg:w-[400px] lg:shrink-0">
                  <motion.div
                    className="h-full"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: EASE, delay: pinned && i < 3 ? i * 0.1 : 0 }}
                  >
                    <div className={`h-full transition-[opacity,scale] duration-500 ease-[var(--ease-out)] ${focus ? "scale-100 opacity-100" : "scale-[0.95] opacity-45"}`}>
                      <GlowCard customSize className="flex h-full flex-col p-6 sm:p-7">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-[22px] leading-none grad-text">{d.time}</span>
                          <span className="label text-[11px] text-charcoal/50">
                            {String(i + 1).padStart(2, "0")} · {d.step}
                          </span>
                        </div>
                        <div className="relative mt-5 h-36 overflow-hidden rounded-[8px] bg-charcoal/20">
                          <Photo name={d.img} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw" decorative className={`transition-transform duration-[1200ms] ease-[var(--ease-out)] ${focus && pinned ? "scale-105" : "scale-100"}`} />
                          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(3_3_3/0.7),transparent_55%)]" />
                        </div>
                        <motion.span
                          className="relative z-10 -mt-6 ml-4 grid size-12 place-items-center rounded-[8px] bg-[#1a1024] text-[#d8b4fe] ring-1 ring-[#a855f780]"
                          animate={focus && pinned ? { rotate: [0, -8, 8, 0], scale: [1, 1.12, 1] } : { rotate: 0, scale: 1 }}
                          transition={{ duration: 0.6, ease: EASE }}
                        >
                          <Icon name={d.icon} size={22} />
                        </motion.span>
                        <h3 className="mt-4 font-display-wide text-[1.5rem] leading-tight tracking-tightish">{d.title}</h3>
                        <p className="mt-3 leading-relaxed text-muted">{d.body}</p>
                        <p className="mt-auto pt-8">
                          <span
                            className={`inline-flex items-center gap-2 rounded-[6px] px-3 py-2 font-mono text-[12px] ring-1 transition-colors duration-500 ${
                              focus ? "bg-[#a855f726] text-[#e9d5ff] ring-[#a855f780]" : "bg-paper text-[#d8b4fe] ring-[#a78bfa33]"
                            }`}
                          >
                            <motion.span
                              className="inline-flex"
                              animate={focus ? { scale: [0.4, 1.25, 1], opacity: 1 } : { scale: 1, opacity: 0.6 }}
                              transition={{ duration: 0.45, ease: EASE, delay: 0.15 }}
                            >
                              <Icon name="check" size={13} strokeWidth={3} />
                            </motion.span>
                            {d.chip}
                          </span>
                        </p>
                      </GlowCard>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
