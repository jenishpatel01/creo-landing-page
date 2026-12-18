"use client";

import { LayoutGroup, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";
import { FeatureCopy } from "./feature-copy";

import { GlowCard } from "@/components/ui/spotlight-card";
const CHIPS = [
  { id: "reel", label: "Reel: ink timelapse", color: "var(--coral)" },
  { id: "letter", label: "Studio letter", color: "var(--mint)" },
  { id: "live", label: "Live Q&A", color: "var(--lavender)" },
];

/* Each step is where the three chips sit (cell index 0..20). */
const STEPS = [
  [2, 9, 17],
  [4, 9, 17],
  [4, 11, 17],
  [4, 11, 15],
  [6, 11, 15],
  [6, 8, 15],
  [2, 8, 17],
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function PlannerFeature() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = usePrefersReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2200);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const where = STEPS[step];

  return (
    <article id="feature-planner" aria-labelledby="planner-title" className="relative h-full">
      <GlowCard customSize className="h-full">
      <div className="relative overflow-clip rounded-[10px] px-5 py-14 sm:px-12 sm:py-20">
            <div className="relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <FeatureCopy
          n="01"
          kicker="Content planner"
          title={<span id="planner-title">Your week, <br />at a glance.</span>}
          body="Bring every idea, draft and scheduled post into one clear creative calendar."
          points={["Drag to reschedule", "Per-platform captions", "Draft → scheduled"]}
        />

        <div ref={ref} className="rounded-[12px] bg-paper p-3 shadow-float sm:p-5" role="img" aria-label="Animated calendar: posts move between dates as plans change">
          <div className="mb-3 flex items-center justify-between px-1">
            <p className="font-display-wide text-xl tracking-tightish">June · weeks 23–25</p>
            <span className="label rounded-lg bg-cream px-2 py-1 text-muted">Auto-saved</span>
          </div>
          <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
            {DAYS.map((d) => (
              <span key={d} className="pb-1 text-center font-mono text-[10px] text-muted">
                {d}
              </span>
            ))}
            <LayoutGroup>
              {Array.from({ length: 21 }, (_, cell) => {
                const here = CHIPS.filter((_, i) => where[i] === cell);
                return (
                  <div key={cell} className={`relative min-h-[64px] rounded-xl p-1 sm:min-h-[84px] sm:p-1.5 ${here.length ? "bg-cream-2" : "bg-cream"}`}>
                    <span className="block px-0.5 text-[11px] font-bold text-charcoal/60">{cell + 5}</span>
                    {here.map((c) => (
                      <motion.span
                        key={c.id}
                        layoutId={`chip-${c.id}`}
                        transition={{ type: "spring", stiffness: 260, damping: 24 }}
                        className="mt-1 block rounded-lg px-1.5 py-1.5 text-[9px] font-semibold leading-tight shadow-[0_6px_12px_-8px_rgb(0_0_0/.6)] sm:text-[11px]"
                        style={{ background: c.color }}
                      >
                        <span className="line-clamp-2">{c.label}</span>
                      </motion.span>
                    ))}
                  </div>
                );
              })}
            </LayoutGroup>
          </div>
        </div>
      </div>
    </div>
      </GlowCard>
    </article>
  );
}
