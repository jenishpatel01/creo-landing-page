"use client";

import { motion } from "framer-motion";
import { Counter } from "@/components/ui/counter";
import { FeatureCopy } from "./feature-copy";

import { GlowCard } from "@/components/ui/spotlight-card";
const BARS = [38, 52, 44, 61, 57, 72, 88];
const EASE = [0.22, 1, 0.36, 1] as const;

export function AnalyticsFeature() {
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <article id="feature-analytics" aria-labelledby="analytics-title" className="relative h-full">
      <GlowCard customSize className="h-full">
      <div className="relative flex h-full flex-col overflow-clip rounded-[10px] px-5 py-14 sm:px-10 sm:py-16">
      <FeatureCopy
        n="03"
        kicker="Performance analytics"
        title={<span id="analytics-title">Know what<br />lands.</span>}
        body="Understand what connects with your audience and what deserves more attention."
      />
      <div className="mt-10 grid flex-1 content-end gap-3" role="img" aria-label="Example analytics: weekly saves rising, and a retention ring at 64 percent">
        <div className="rounded-[8px] bg-paper p-5 shadow-float">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[11px] text-muted">Saves this week</p>
              <p className="mt-1 font-display-wide text-[2.6rem] leading-none tracking-tightish">
                <Counter value={1284} />
              </p>
            </div>
            <span className="rounded-lg bg-mint-soft px-2 py-1 font-mono text-xs font-bold text-mint-deep">▲ 32%</span>
          </div>
          <div className="mt-5 flex h-28 items-end gap-2">
            {BARS.map((b, i) => (
              <motion.span
                key={i}
                className={`flex-1 origin-bottom rounded-t-lg rounded-b-sm ${i === BARS.length - 1 ? "bg-grad" : "bg-[#4c1d95]"}`}
                style={{ height: `${b}%` }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.06 }}
              />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-[auto_1fr] items-center gap-4 rounded-[8px] bg-paper p-4 ring-1 ring-[#a78bfa26]">
          <svg viewBox="0 0 110 110" className="size-24" aria-hidden="true">
            <circle cx="55" cy="55" r={r} fill="none" stroke="rgb(245 240 232 / .15)" strokeWidth="12" />
            <motion.circle
              cx="55"
              cy="55"
              r={r}
              fill="none"
              stroke="var(--butter)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={c}
              transform="rotate(-90 55 55)"
              initial={{ strokeDashoffset: c }}
              whileInView={{ strokeDashoffset: c * (1 - 0.64) }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
            />
            <text x="55" y="61" textAnchor="middle" fill="currentColor" fontSize="20" fontWeight="800" fontFamily="var(--font-display)">
              64%
            </text>
          </svg>
          <div>
            <p className="font-semibold">Viewers stayed past the hook</p>
            <p className="mt-1 text-sm text-muted">Short process clips hold attention best. Plan more of them.</p>
          </div>
        </div>
      </div>
    </div>
      </GlowCard>
    </article>
  );
}
