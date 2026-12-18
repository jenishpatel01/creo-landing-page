"use client";

import { motion } from "framer-motion";
import { Icon } from "@/components/ui/icons";
import { FeatureCopy } from "./feature-copy";

import { GlowCard } from "@/components/ui/spotlight-card";
const EASE = [0.22, 1, 0.36, 1] as const;
const STEPS = ["Brief", "Draft", "Review", "Live"];
const DELIVERABLES = [
  { t: "Concept and moodboard", done: true },
  { t: "Reel draft 1", done: true },
  { t: "Reel draft 2", done: true },
  { t: "Story set (3 frames)", done: false },
];

export function CollabsFeature() {
  return (
    <article id="feature-collabs" aria-labelledby="collabs-title" className="relative h-full">
      <GlowCard customSize className="h-full">
      <div className="relative overflow-clip rounded-[10px] px-5 py-14 sm:px-12 sm:py-20">
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative order-2 lg:order-1" role="img" aria-label="A brand collaboration: status at Review, three of four deliverables done, and a message from the brand">
          <motion.div
            className="relative z-10 max-w-[520px] rounded-[12px] bg-paper p-5 shadow-float sm:p-6"
            initial={{ rotate: -3, y: 40, opacity: 0 }}
            whileInView={{ rotate: -1.5, y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-lg bg-butter font-display-wide text-lg">N</span>
                <div>
                  <p className="font-semibold leading-tight">Nova Paints × Studio Sol</p>
                  <p className="font-mono text-[11px] text-muted">Spring campaign · due Jun 18</p>
                </div>
              </div>
              <span className="hidden rounded-lg bg-butter-soft px-2 py-1 text-xs font-bold text-[#d8b4fe] sm:block">In review</span>
            </div>

            {/* status stepper */}
            <ol className="mt-6 grid grid-cols-4 gap-2">
              {STEPS.map((s, i) => (
                <li key={s} className="grid gap-2">
                  <span className="h-2 overflow-hidden rounded-full bg-charcoal/10">
                    <motion.span
                      className={`block h-full origin-left rounded-full ${i < 2 ? "bg-charcoal" : i === 2 ? "bg-coral" : "bg-transparent"}`}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: i < 2 ? 1 : i === 2 ? 0.6 : 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease: EASE, delay: 0.4 + i * 0.25 }}
                    />
                  </span>
                  <span className={`text-xs font-semibold ${i <= 2 ? "text-charcoal" : "text-muted"}`}>{s}</span>
                </li>
              ))}
            </ol>

            <ul className="mt-5 grid gap-2">
              {DELIVERABLES.map((d, i) => (
                <motion.li
                  key={d.t}
                  className="flex items-center gap-3 rounded-xl bg-cream px-3 py-2.5 text-sm"
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.12, duration: 0.5, ease: EASE }}
                >
                  <motion.span
                    className={`grid size-5 place-items-center rounded-md ${d.done ? "bg-mint-deep text-paper" : "ring-2 ring-charcoal/25"}`}
                    initial={{ scale: 0.4 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 500, damping: 14, delay: 0.9 + i * 0.15 }}
                  >
                    {d.done && <Icon name="check" size={13} strokeWidth={3.2} />}
                  </motion.span>
                  <span className={d.done ? "text-charcoal/60 line-through decoration-2" : "font-semibold"}>{d.t}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* people + message */}
          <motion.div
            className="relative z-20 -mt-6 ml-auto w-[min(300px,88%)] rounded-[8px] bg-paper p-4 text-charcoal shadow-float ring-1 ring-[#a78bfa33] sm:-mt-10 lg:absolute lg:-bottom-10 lg:right-0"
            initial={{ y: 30, opacity: 0, rotate: 6 }}
            whileInView={{ y: 0, opacity: 1, rotate: 3 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <span className="flex -space-x-2">
                <span className="grid size-8 place-items-center rounded-full bg-lavender text-xs font-bold text-charcoal ring-2 ring-paper">RK</span>
                <span className="grid size-8 place-items-center rounded-full bg-mint text-xs font-bold text-charcoal ring-2 ring-paper">SS</span>
              </span>
              <p className="text-xs text-muted">Rina · Nova Paints</p>
            </div>
            <p className="mt-3 rounded-lg rounded-tl-md bg-cream px-3 py-2.5 text-sm">Love draft 2. Could the story set go out Thursday?</p>
            <p className="mt-2 ml-auto w-fit rounded-lg rounded-tr-md bg-grad px-3 py-2 text-sm font-semibold text-white">Yes, scheduled for Thu 18:00</p>
          </motion.div>
        </div>

        <FeatureCopy
          className="order-1 lg:order-2"
          n="04"
          kicker="Brand collaborations"
          title={<span id="collabs-title">Deals without<br />the chaos.</span>}
          body="Keep partnerships, deliverables and conversations organized."
          points={["Briefs & deadlines", "Approval status", "Notes per partner"]}
        />
      </div>
    </div>
      </GlowCard>
    </article>
  );
}
