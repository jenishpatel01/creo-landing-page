"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import { SAMPLE_CREATORS } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { PlatformBadge } from "@/components/ui/platform-badge";
import { Icon } from "@/components/ui/icons";
import { GlowCard } from "@/components/ui/spotlight-card";
import { areaPath } from "./showcase/widgets";
import { Photo } from "@/components/ui/photo";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Illustrative "before vs after" engagement shapes per sample creator. */
const SERIES = [
  [12, 14, 13, 18, 22, 21, 27, 31, 36, 34, 41, 46],
  [20, 18, 22, 21, 24, 29, 27, 33, 38, 37, 44, 49],
  [9, 12, 15, 14, 19, 24, 23, 29, 28, 35, 41, 47],
];

export function Creators() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = SAMPLE_CREATORS[i];
  const { line, area } = areaPath(SERIES[i], 300, 90);

  const onKey = (e: KeyboardEvent) => {
    const n = SAMPLE_CREATORS.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + n) % n;
    if (next < 0) return;
    e.preventDefault();
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="creators" aria-labelledby="creators-title" className="relative overflow-clip border-t border-[#a78bfa26] py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <SectionTag n="07" tone="lavender" className="text-charcoal/70">
              Creators
            </SectionTag>
            <h2 id="creators-title" className="mt-6 font-display text-[clamp(23px,4.2vw,53px)] uppercase leading-[1.35] tracking-display">
              One workspace.
              <br />
              <span className="grad-text">Many ways to create.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg leading-relaxed text-muted">
              How different creators could shape CREO around their work.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-xl bg-paper px-3 py-2 text-sm font-medium ring-1 ring-charcoal/10">
              <Icon name="eye" size={15} /> Sample creators and stories, written to illustrate the product.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-[300px_1fr] lg:gap-5">
          {/* creator selector */}
          <div role="tablist" aria-label="Sample creators" aria-orientation="vertical" onKeyDown={onKey} className="no-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:overflow-visible lg:px-0">
            {SAMPLE_CREATORS.map((s, k) => {
              const on = k === i;
              return (
                <button
                  key={s.handle}
                  ref={(el) => {
                    tabs.current[k] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`creator-tab-${k}`}
                  aria-selected={on}
                  aria-controls="creator-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setI(k)}
                  className={`flex min-w-[240px] items-center gap-3 rounded-[8px] p-3 text-left transition-all duration-300 lg:min-w-0 ${on ? "bg-grad text-white shadow-float" : "bg-paper ring-1 ring-charcoal/8 hover:-translate-y-0.5"}`}
                >
                  <span className={`relative size-14 shrink-0 overflow-hidden rounded-[8px] ring-2 ${on ? "ring-white/70" : "ring-[#a78bfa40]"}`}>
                    <Photo name={s.avatar} sizes="56px" decorative />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{s.name}</span>
                    <span className={`block font-mono text-xs ${on ? "text-white/75" : "text-muted"}`}>
                      {s.niche} · {s.handle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* story */}
          <GlowCard customSize>
          <div id="creator-panel" role="tabpanel" aria-labelledby={`creator-tab-${i}`} className="relative overflow-hidden rounded-[10px] p-6 sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={c.handle}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="grid gap-8 xl:grid-cols-[1.2fr_1fr]"
              >
                <figure>
                  <p className="label text-charcoal/60">Sample story</p>
                  <blockquote className="mt-4 font-display-wide text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.08] tracking-tightish">
                    <span aria-hidden="true" className="mr-1 text-[1.4em] leading-none" style={{ color: c.color }}>
                      “
                    </span>
                    {c.quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="relative size-10 shrink-0 overflow-hidden rounded-xl ring-1 ring-[#a78bfa40]">
                      <Photo name={c.avatar} sizes="40px" decorative />
                    </span>
                    <span>
                      <span className="block font-semibold">{c.name}</span>
                      <span className="block text-sm text-charcoal/65">{c.niche}, sample profile</span>
                    </span>
                    <span className="ml-auto flex gap-1">
                      {c.platforms.map((p) => (
                        <PlatformBadge key={p} short={p} size={24} />
                      ))}
                    </span>
                  </figcaption>
                </figure>

                <div className="grid content-start gap-3">
                  <div>
                    <p className="label text-muted">Recent work</p>
                    <ul className="mt-2 grid grid-cols-3 gap-2" aria-label={`Sample work by ${c.name}`}>
                      {c.works.map((w, k) => (
                        <motion.li
                          key={w}
                          className="group relative aspect-[4/3] overflow-hidden rounded-[8px] bg-charcoal/20 ring-1 ring-[#a78bfa26]"
                          initial={{ opacity: 0, y: 12, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.45, ease: EASE, delay: 0.15 + k * 0.07 }}
                        >
                          <Photo name={w} sizes="(min-width: 1280px) 140px, 30vw" className="transition-transform duration-500 group-hover:scale-110" />
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[8px] bg-paper p-4 shadow-clay">
                    <p className="label text-muted">Workflow change</p>
                    <div className="mt-3 grid gap-2">
                      <p className="flex items-start gap-2 rounded-xl bg-cream px-3 py-2.5 text-sm">
                        <span className="mt-0.5 shrink-0 rounded-md bg-charcoal/10 px-1.5 text-[10px] font-bold uppercase">Before</span>
                        <span className="text-charcoal/70 line-through decoration-charcoal/30">{c.before}</span>
                      </p>
                      <p className="flex items-start gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold" style={{ background: "var(--cream-2)" }}>
                        <span className="mt-0.5 shrink-0 whitespace-nowrap rounded-md bg-charcoal px-1.5 text-[10px] font-bold uppercase text-cream">With CREO</span>
                        {c.after}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-[8px] bg-cream p-4 ring-1 ring-[#a78bfa26]">
                    <div className="flex items-center justify-between">
                      <p className="label text-muted">Example performance view</p>
                      <span className="rounded-md bg-charcoal/10 px-1.5 py-0.5 font-mono text-[10px]">12 weeks</span>
                    </div>
                    <svg viewBox="0 0 300 90" className="mt-3 h-24 w-full" role="img" aria-label="Example chart: engagement trending upward over twelve weeks">
                      <motion.path key={`a-${i}`} d={area} fill={c.color} fillOpacity=".25" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} />
                      <motion.path
                        key={`l-${i}`}
                        d={line}
                        fill="none"
                        stroke={c.color}
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.1, ease: EASE }}
                      />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
}
