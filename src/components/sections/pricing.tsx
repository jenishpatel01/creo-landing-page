"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type CSSProperties } from "react";
import { PRICING } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { Icon, type IconName } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { useGetStarted } from "@/components/providers/get-started";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Photo } from "@/components/ui/photo";

const COMPARE: { row: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { row: "Connected platforms", values: ["2", "Unlimited", "Unlimited"] },
  { row: "Content calendar", values: [true, true, true] },
  { row: "Creative library storage", values: ["2 GB", "100 GB", "1 TB shared"] },
  { row: "Performance history", values: ["30 days", "Full", "Full"] },
  { row: "Brand collaboration tracker", values: [false, true, true] },
  { row: "AI content assistant", values: [false, true, true] },
  { row: "Public creator profile", values: [false, true, true] },
  { row: "Team seats", values: ["1", "1", "Up to 10"] },
  { row: "Approval flows and roles", values: [false, false, true] },
];

const PLAN_ICON: Record<(typeof PRICING)[number]["id"], IconName> = { free: "sparkle", pro: "wand", studio: "layers" };

const ASSURANCES: { icon: IconName; text: string }[] = [
  { icon: "refresh", text: "Switch plans or cancel anytime" },
  { icon: "folder", text: "Export your work in open formats" },
  { icon: "check", text: "Free plan with no time limit" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function Cell({ v, pro }: { v: string | boolean; pro?: boolean }) {
  if (v === true)
    return (
      <span className={`inline-grid size-6 place-items-center rounded-full ${pro ? "bg-grad text-white shadow-[0_0_16px_-2px_rgb(168_85_247/0.8)]" : "bg-[#a855f733] text-[#e9d5ff]"}`}>
        <Icon name="check" size={13} strokeWidth={3} />
        <span className="sr-only">Included</span>
      </span>
    );
  if (v === false)
    return (
      <span className="text-charcoal/25">
        <span aria-hidden="true">—</span>
        <span className="sr-only">Not included</span>
      </span>
    );
  return <span className={pro ? "font-semibold text-[#f5f3ff]" : "font-medium text-charcoal/85"}>{v}</span>;
}

function Price({ value }: { value: number }) {
  return (
    <span className="flex items-start font-display-wide leading-none tracking-display">
      <span className="mr-1 mt-1.5 text-2xl text-charcoal/60">$</span>
      <span className="relative inline-block overflow-hidden text-[64px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={value} className="inline-block" initial={{ y: "-100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "100%", opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

export function Pricing() {
  const [yearly, setYearly] = useState(true);
  const { open } = useGetStarted();

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative isolate overflow-clip border-t border-[#a78bfa26] py-24 sm:py-32">
      {/* ambient light + faint grid behind the plans */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[38%] h-[620px] w-[min(1100px,120vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(124_58_237/0.28),rgb(168_85_247/0.08)_55%,transparent)] blur-2xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(167_139_250/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(167_139_250/0.06)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(60%_50%_at_50%_40%,#000,transparent)]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <SectionTag n="09" tone="ink" className="justify-center text-charcoal/70">
            Pricing
          </SectionTag>
          <h2 id="pricing-title" className="mt-6 font-display text-[clamp(23px,4.2vw,53px)] uppercase leading-[1.35] tracking-display">
            Grow at <span className="grad-text">your pace.</span>
          </h2>
          <p className="mt-5 max-w-[480px] text-[1.05rem] leading-relaxed text-muted">Start free. Upgrade when your work outgrows it. Every plan keeps your files, plans and history yours.</p>

          <div className="mt-9 flex items-center gap-1 rounded-full bg-[#0d0817] p-1.5 ring-1 ring-[#a78bfa33] shadow-[inset_0_1px_0_rgb(255_255_255/0.04)]" role="group" aria-label="Billing period">
            {[
              { v: false, label: "Monthly" },
              { v: true, label: "Yearly" },
            ].map((o) => (
              <button
                key={o.label}
                type="button"
                aria-pressed={yearly === o.v}
                onClick={() => setYearly(o.v)}
                className={`relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${yearly === o.v ? "text-white" : "text-charcoal/65 hover:text-charcoal"}`}
              >
                {yearly === o.v && (
                  <motion.span layoutId="billing" className="absolute inset-0 rounded-full bg-grad shadow-[0_6px_24px_-6px_rgb(168_85_247/0.9)]" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                <span className="relative">{o.label}</span>
                {o.v && (
                  <span className={`relative rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${yearly ? "bg-white/20 text-white" : "bg-[#a855f726] text-[#d8b4fe]"}`}>−20%</span>
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <RevealGroup className="mt-16 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-4">
          {PRICING.map((p, idx) => {
            const pro = p.id === "pro";
            const price = yearly ? p.yearly : p.monthly;
            const saving = (p.monthly - p.yearly) * 12;
            const unit = price === 0 ? "forever" : p.id === "studio" ? "per seat / month" : "per month";
            const card = (
              <GlowCard
                customSize
                style={pro ? ({ "--backup-border": "transparent", "--backdrop": "hsl(268 55% 7%)" } as CSSProperties) : undefined}
                className={`group flex h-full flex-col overflow-hidden p-7 sm:p-8 ${pro ? "lg:py-11" : ""}`}
              >
                {pro && (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.22] [mask-image:linear-gradient(to_bottom,#000,transparent_55%)]">
                    <Photo name="violetWave" sizes="420px" decorative />
                  </div>
                )}
                <div className="relative flex items-center gap-3">
                  <span
                    className={`grid size-11 place-items-center rounded-[10px] transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-6 group-hover:scale-110 ${
                      pro ? "bg-grad text-white shadow-[0_8px_24px_-6px_rgb(168_85_247/0.9)]" : "bg-[#a855f71a] text-[#d8b4fe] ring-1 ring-[#a855f740]"
                    }`}
                  >
                    <Icon name={PLAN_ICON[p.id]} size={20} />
                  </span>
                  <h3 className="font-display text-[22px] uppercase tracking-display">{p.name}</h3>
                  {pro && (
                    <span className="ml-auto flex items-center gap-1.5 rounded-full bg-[#f0abfc1f] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#f5d0fe] ring-1 ring-[#f0abfc59]">
                      <Icon name="sparkle" size={11} /> Most popular
                    </span>
                  )}
                </div>
                <p className="relative mt-4 min-h-[3em] text-muted">{p.tagline}</p>

                <div className="relative mt-6">
                  <div className="flex items-end gap-3">
                    <Price value={price} />
                    <span className="pb-2 text-sm leading-tight text-muted">
                      {unit}
                      {price > 0 && yearly ? <span className="block">billed yearly</span> : null}
                    </span>
                  </div>
                  <p className="mt-3 h-6 text-sm">
                    <AnimatePresence mode="wait" initial={false}>
                      {yearly && saving > 0 ? (
                        <motion.span key="save" className="inline-flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
                          <span className="text-charcoal/40 line-through decoration-[#f0abfc]">${p.monthly}</span>
                          <span className="rounded-full bg-[#a855f726] px-2 py-0.5 font-mono text-[11px] font-bold text-[#e9d5ff]">
                            Save ${saving}
                            {p.id === "studio" ? "/seat" : ""} a year
                          </span>
                        </motion.span>
                      ) : (
                        <motion.span key="none" className="font-mono text-[11px] uppercase tracking-wider text-charcoal/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          {price === 0 ? "No card needed" : "Billed monthly"}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </p>
                </div>

                <div className="relative mt-6">
                  <Button onClick={() => open({ plan: p.id })} variant={pro ? "ink" : "ghost"} className="w-full" size="lg">
                    {p.cta}
                  </Button>
                </div>

                <div className="relative mt-8 flex items-center gap-3">
                  <span className="label shrink-0 text-[10px] text-charcoal/45">{idx === 0 ? "Includes" : `Everything in ${PRICING[idx - 1].name}, plus`}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-[#a78bfa40] to-transparent" />
                </div>
                <ul className="relative mt-5 grid gap-3 text-[0.95rem]">
                  {p.features
                    .filter((f) => !f.startsWith("Everything in"))
                    .map((f, k) => (
                      <motion.li
                        key={f}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.8 }}
                        transition={{ duration: 0.4, ease: EASE, delay: 0.1 + k * 0.05 }}
                      >
                        <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${pro ? "bg-grad text-white" : "bg-[#a855f733] text-[#e9d5ff]"}`}>
                          <Icon name="check" size={11} strokeWidth={3.2} />
                        </span>
                        <span className="text-charcoal/90">{f}</span>
                      </motion.li>
                    ))}
                </ul>
              </GlowCard>
            );

            return (
              <RevealItem key={p.id} as="article" className={`h-full ${pro ? "lg:-my-5" : ""}`}>
                <div className={`h-full transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5 ${pro ? "spin-border rounded-[14px] shadow-[0_30px_80px_-30px_rgb(168_85_247/0.7)]" : ""}`}>{card}</div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal className="mt-12">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-charcoal/70">
            {ASSURANCES.map((a) => (
              <li key={a.text} className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-full bg-[#a855f71a] text-[#c4b5fd]">
                  <Icon name={a.icon} size={12} strokeWidth={2.5} />
                </span>
                {a.text}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-14">
          <details className="group overflow-hidden rounded-[16px] bg-[#0b0713cc] ring-1 ring-[#a78bfa2e] backdrop-blur">
            <summary className="flex cursor-pointer list-none items-center gap-4 px-6 py-5 transition-colors hover:bg-[#a855f70a] [&::-webkit-details-marker]:hidden">
              <span className="grid size-10 place-items-center rounded-[10px] bg-[#a855f71a] text-[#d8b4fe] ring-1 ring-[#a855f740]">
                <Icon name="grid" size={18} />
              </span>
              <span className="flex-1">
                <span className="block font-semibold">Compare all features</span>
                <span className="block text-sm text-muted">
                  {COMPARE.length} features across {PRICING.length} plans
                </span>
              </span>
              <span className="grid size-9 place-items-center rounded-full bg-[#ffffff0d] ring-1 ring-[#a78bfa33] transition-transform duration-300 group-open:rotate-45">
                <Icon name="plus" size={16} />
              </span>
            </summary>
            <div className="overflow-x-auto border-t border-[#a78bfa1f] px-3 pb-5 sm:px-6">
              <table className="w-full min-w-[600px] text-left text-sm">
                <caption className="sr-only">Feature comparison across Free, Pro and Studio</caption>
                <thead>
                  <tr>
                    <th scope="col" className="py-5 pr-4 align-bottom font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      Feature
                    </th>
                    {PRICING.map((p) => (
                      <th key={p.id} scope="col" className={`relative px-3 py-5 text-center align-bottom ${p.id === "pro" ? "bg-[#a855f714]" : ""}`}>
                        {p.id === "pro" && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-grad" />}
                        <span className="block font-display text-base uppercase">{p.name}</span>
                        <span className="mt-1 block font-mono text-[11px] font-normal text-muted">{p.monthly === 0 ? "Free" : `from $${p.yearly}/mo`}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map((r) => (
                    <tr key={r.row} className="border-t border-[#a78bfa1a] transition-colors hover:bg-[#a855f70a]">
                      <th scope="row" className="py-3.5 pr-4 font-medium text-charcoal/85">
                        {r.row}
                      </th>
                      {r.values.map((v, k) => (
                        <td key={k} className={`px-3 py-3.5 text-center ${k === 1 ? "bg-[#a855f714]" : ""}`}>
                          <Cell v={v} pro={k === 1} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </Reveal>
      </div>
    </section>
  );
}
