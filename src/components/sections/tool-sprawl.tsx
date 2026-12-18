"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { TOOL_SPRAWL } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { Icon } from "@/components/ui/icons";
import { StepReveal } from "@/components/ui/motion-bits";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Scatter positions for the "before" state: [mobile x, mobile y, desktop x, desktop y, rotation]. */
const SCATTER: [string, string, string, string, number][] = [
  ["3%", "4%", "3%", "8%", -6],
  ["52%", "9%", "25%", "50%", 5],
  ["6%", "23%", "44%", "5%", -3],
  ["54%", "31%", "65%", "40%", 7],
  ["2%", "47%", "80%", "17%", -8],
  ["50%", "54%", "9%", "72%", 4],
  ["5%", "71%", "56%", "74%", -5],
];

/* Unread badges that nag in the "before" state. */
const BADGES: Record<number, string> = { 0: "3", 3: "!", 4: "9+", 5: "2" };

type Mode = "before" | "after";

/** Before/after: scattered tool chips snap into one CREO workspace. Flips once on its own, then follows the toggle. */
export function ToolSprawl() {
  const [mode, setMode] = useState<Mode>("before");
  const touched = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.55, once: true });

  useEffect(() => {
    if (!inView || touched.current) return;
    const id = window.setTimeout(() => {
      if (!touched.current) setMode("after");
    }, 1400);
    return () => window.clearTimeout(id);
  }, [inView]);

  const choose = (m: Mode) => {
    touched.current = true;
    setMode(m);
  };
  const after = mode === "after";

  return (
    <section id="why" aria-labelledby="why-title" className="border-t border-[#a78bfa26] py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <SectionTag n="02" className="text-charcoal/70">
              Why CREO
            </SectionTag>
            <h2 id="why-title" className="mt-6 font-display text-[clamp(23px,4.2vw,53px)] uppercase leading-[1.35] tracking-display">
              From seven tabs
              <br />
              <StepReveal className="grad-text" delay={0.2}>to one.</StepReveal>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-[460px] text-[1.05rem] leading-relaxed text-muted">
              Notes in one app, plans in a spreadsheet, briefs in your inbox, numbers in five dashboards. CREO pulls the pieces of a creative practice into a single workspace.
            </p>
            <div role="group" aria-label="Compare" className="mt-6 inline-flex gap-1 rounded-[8px] bg-cream-2 p-1.5 ring-1 ring-[#a78bfa26]">
              {(["before", "after"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => choose(m)}
                  className={`notch px-4 py-2 font-mono text-[13px] font-bold transition-colors ${mode === m ? "bg-grad text-white" : "text-charcoal/70 hover:text-charcoal"}`}
                >
                  {m === "before" ? "Without CREO" : "With CREO"}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div
          ref={stageRef}
          className={`relative mt-14 h-[500px] overflow-hidden rounded-[12px] transition-[background-color,box-shadow] duration-700 sm:h-[420px] ${
            after ? "bg-[#0b0713] shadow-[inset_0_0_0_1px_rgb(168_85_247/0.45),0_30px_80px_-40px_rgb(168_85_247/0.45)]" : "bg-transparent shadow-[inset_0_0_0_1px_rgb(167_139_250/0.12)]"
          }`}
        >
          <AnimatePresence>
            {after && (
              <motion.span
                key="scan"
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-[linear-gradient(90deg,transparent,rgb(168_85_247/0.35),transparent)]"
                initial={{ x: "-120%", opacity: 1 }}
                animate={{ x: "1400%", opacity: [1, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1], delay: 0.35 }}
              />
            )}
          </AnimatePresence>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[12px]">
            <motion.div
              className="absolute -inset-x-10 top-1/2 h-[60%] -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(168_85_247/0.22),transparent)]"
              animate={{ opacity: after ? 1 : 0, scale: after ? 1 : 0.6 }}
              transition={{ duration: 1, ease: EASE }}
            />
          </div>
          <motion.p
            className="label absolute left-5 top-5 flex items-center gap-2 text-[11px] text-[#c4b5fd]"
            animate={{ opacity: after ? 1 : 0, y: after ? 0 : -6 }}
            transition={{ duration: 0.5, ease: EASE }}
            aria-hidden={!after}
          >
            <span className="inline-block size-[6px] bg-[#a855f7]" />
            CREO workspace · 1 tab
          </motion.p>
          <motion.p
            className="label absolute right-5 top-5 text-[11px] text-charcoal/45"
            animate={{ opacity: after ? 0 : 1 }}
            transition={{ duration: 0.4 }}
            aria-hidden={after}
          >
            7 tools · 7 logins
          </motion.p>

          <ul
            aria-label={after ? "Inside one CREO workspace" : "Tools a creator juggles without CREO"}
            className={after ? "absolute inset-0 flex flex-wrap content-center justify-center gap-3 px-4 pt-10 sm:px-16" : "absolute inset-0"}
          >
            {TOOL_SPRAWL.map((t, i) => {
              const [mx, my, dx, dy, rot] = SCATTER[i];
              const pos = { "--mx": mx, "--my": my, "--dx": dx, "--dy": dy } as CSSProperties;
              return (
                <motion.li
                  key={t.before}
                  layout="position"
                  transition={{ layout: { duration: 0.9, ease: EASE, delay: i * 0.04 } }}
                  style={after ? undefined : pos}
                  className={
                    after
                      ? "w-[150px] sm:w-[190px]"
                      : "absolute left-[var(--mx)] top-[var(--my)] w-[150px] sm:left-[var(--dx)] sm:top-[var(--dy)] sm:w-[190px]"
                  }
                >
                  <motion.div
                    animate={after ? { rotate: 0, y: 0 } : { rotate: [rot, rot + 2.5, rot], y: [0, -7, 0] }}
                    transition={after ? { duration: 0.9, ease: EASE, delay: i * 0.04 } : { duration: 3 + i * 0.35, repeat: Infinity, ease: "easeInOut", delay: i * 0.12 }}
                    className={`relative flex h-14 items-center gap-2.5 rounded-[8px] px-3 text-sm font-semibold transition-colors duration-500 ${
                      after ? "border border-[#a855f766] bg-paper text-charcoal" : "border border-dashed border-[#ffffff29] bg-[#0d0b12] text-charcoal/60"
                    }`}
                  >
                    <span className={`grid size-8 shrink-0 place-items-center rounded-[6px] transition-colors duration-500 ${after ? "bg-grad text-white" : "bg-[#ffffff0d] text-charcoal/50"}`}>
                      <Icon name={t.icon} size={15} />
                    </span>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={after ? "a" : "b"}
                        className="leading-tight"
                        initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                        transition={{ duration: 0.3, delay: after ? 0.35 + i * 0.05 : 0 }}
                      >
                        {after ? t.after : t.before}
                      </motion.span>
                    </AnimatePresence>
                    <AnimatePresence>
                      {!after && BADGES[i] && (
                        <motion.span
                          aria-hidden="true"
                          className="absolute -right-2 -top-2"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.2 + i * 0.08 }}
                        >
                          <span className="badge-pop grid h-5 min-w-5 place-items-center bg-[#f0abfc] px-1 font-mono text-[10px] font-bold text-[#1a0b2e]" style={{ animationDelay: `${i * 0.3}s` }}>
                            {BADGES[i]}
                          </span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
