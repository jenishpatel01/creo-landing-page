"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Photo } from "@/components/ui/photo";
import { useState } from "react";
import { Icon } from "@/components/ui/icons";
import { PlatformBadge } from "@/components/ui/platform-badge";
import { Counter } from "@/components/ui/counter";
import {
  ASSETS,
  AssetLibrary,
  Collaborations,
  Connections,
  CreatorOverview,
  DEALS,
  EngagementChart,
  RecentActivity,
  ScheduledPosts,
  TONE_BG,
  WeekCalendar,
  Widget,
} from "./widgets";

export function OverviewPanel() {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      <CreatorOverview />
      <WeekCalendar />
      <Connections />
      <div className="md:col-span-2 xl:col-span-2">
        <EngagementChart />
      </div>
      <ScheduledPosts />
      <AssetLibrary />
      <Collaborations />
      <RecentActivity />
    </div>
  );
}

/* ---------- calendar ---------- */
type Post = { t: string; c: string; p: string };
const MONTH: Record<number, Post[]> = {
  2: [{ t: "Sketchbook flip", c: "var(--butter)", p: "IG" }],
  5: [{ t: "Tool review", c: "var(--lavender)", p: "YT" }],
  9: [{ t: "Ink timelapse", c: "var(--coral)", p: "TT" }],
  10: [{ t: "Studio letter", c: "var(--mint)", p: "NL" }, { t: "Poll: next series", c: "var(--butter)", p: "IG" }],
  13: [{ t: "Nova Paints reel", c: "var(--coral)", p: "IG" }],
  16: [{ t: "Live Q&A", c: "var(--lavender)", p: "YT" }],
  19: [{ t: "Process carousel", c: "var(--mint)", p: "IN" }],
  23: [{ t: "Studio tour pt. 2", c: "var(--coral)", p: "TT" }],
  27: [{ t: "Monthly recap", c: "var(--butter)", p: "NL" }],
};

export function CalendarPanel() {
  const [day, setDay] = useState(10);
  const posts = MONTH[day] ?? [];
  return (
    <div className="grid gap-3 lg:grid-cols-[1fr_280px]">
      <Widget title="June" icon="calendar" action={<span className="font-mono text-[11px] text-muted">Select a day</span>}>
        <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] text-muted">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
            <span key={d} className="py-1">
              {d}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => {
            const items = MONTH[n] ?? [];
            const selected = n === day;
            return (
              <button
                key={n}
                type="button"
                onClick={() => setDay(n)}
                aria-pressed={selected}
                aria-label={`June ${n}, ${items.length} post${items.length === 1 ? "" : "s"}`}
                className={`flex min-h-[54px] flex-col items-start gap-1 rounded-xl p-1.5 text-left text-xs font-bold transition sm:min-h-[66px] ${selected ? "bg-charcoal text-cream" : "bg-cream hover:bg-cream-2"}`}
              >
                {n}
                <span className="flex flex-wrap gap-0.5">
                  {items.map((it) => (
                    <span key={it.t} className="h-1.5 w-3 rounded-full sm:w-5" style={{ background: it.c }} />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </Widget>
      <Widget title={`June ${day}`} icon="clock">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.ul key={day} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="grid gap-2" aria-live="polite">
            {posts.length === 0 && <li className="rounded-xl bg-cream p-3 text-sm text-muted">Nothing planned. A good day for ideas.</li>}
            {posts.map((p) => (
              <li key={p.t} className="flex items-center gap-2.5 rounded-xl p-3" style={{ background: p.c }}>
                <span className="flex-1 text-sm font-semibold">{p.t}</span>
                <PlatformBadge short={p.p} size={22} />
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </Widget>
    </div>
  );
}

/* ---------- analytics ---------- */
const BY_PLATFORM = [
  { p: "IG", v: 82 },
  { p: "YT", v: 64 },
  { p: "TT", v: 91 },
  { p: "IN", v: 28 },
  { p: "NL", v: 46 },
];

export function AnalyticsPanel() {
  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { k: "Reach", v: 214.6, s: "k", d: 1, c: "bg-butter" },
          { k: "Engagement rate", v: 6.8, s: "%", d: 1, c: "bg-mint" },
          { k: "Saves", v: 4120, s: "", d: 0, c: "bg-lavender" },
          { k: "Watch time", v: 382, s: "h", d: 0, c: "bg-coral" },
        ].map((m) => (
          <div key={m.k} className={`rounded-[8px] p-4 ${m.c}`}>
            <p className="font-mono text-[11px] font-semibold opacity-75">{m.k}</p>
            <p className="mt-2 font-display-wide text-[1.9rem] leading-none tracking-tightish">
              <Counter value={m.v} decimals={m.d} suffix={m.s} />
            </p>
          </div>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr]">
        <EngagementChart tall />
        <Widget title="Engagement by platform" icon="chart">
          <ul className="flex h-[176px] items-end gap-3">
            {BY_PLATFORM.map((b, i) => (
              <li key={b.p} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
                <span className="font-mono text-[11px] font-bold opacity-0 transition group-hover:opacity-100">{b.v}</span>
                <motion.span
                  className="block w-full origin-bottom rounded-t-xl rounded-b-md bg-charcoal transition-colors group-hover:bg-coral"
                  style={{ height: `${b.v}%` }}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 120, damping: 16, delay: i * 0.07 }}
                />
                <PlatformBadge short={b.p} size={22} />
              </li>
            ))}
          </ul>
        </Widget>
      </div>
    </div>
  );
}

/* ---------- library ---------- */
const FILTERS = [
  { id: "all", label: "All" },
  { id: "film", label: "Video" },
  { id: "image", label: "Images" },
  { id: "play", label: "Audio" },
  { id: "doc", label: "Docs" },
] as const;

export function LibraryPanel() {
  const [f, setF] = useState<(typeof FILTERS)[number]["id"]>("all");
  const shown = ASSETS.filter((a) => f === "all" || a.kind === f || (f === "doc" && (a.kind === "file" || a.kind === "layers")));
  return (
    <Widget
      title="Creative library"
      icon="folder"
      action={
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter assets">
          {FILTERS.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={f === x.id}
              onClick={() => setF(x.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${f === x.id ? "bg-charcoal text-cream" : "bg-cream hover:bg-cream-2"}`}
            >
              {x.label}
            </button>
          ))}
        </div>
      }
    >
      <motion.ul layout className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {shown.map((a) => (
            <motion.li
              key={a.name}
              layout
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="overflow-hidden rounded-lg bg-cream"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Photo name={a.img} sizes="(min-width: 1024px) 180px, 45vw" decorative />
                <span className="absolute left-1.5 top-1.5 grid size-6 place-items-center rounded-[6px] bg-[#0b0713cc] text-[#e9d5ff]">
                  <Icon name={a.kind} size={13} />
                </span>
              </div>
              <p className="truncate px-2.5 py-2 font-mono text-[11px]">{a.name}</p>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </Widget>
  );
}

/* ---------- collaborations ---------- */
const STAGES = ["Brief", "Drafting", "In review", "Live"] as const;

export function CollabsPanel() {
  const byStage: Record<string, { brand: string; deliverable: string; tone: string }[]> = {
    Brief: [{ brand: "Paperline", deliverable: "Newsletter feature", tone: "coral" }],
    Drafting: DEALS.filter((d) => d.status === "Drafting").map((d) => ({ ...d })),
    "In review": DEALS.filter((d) => d.status === "In review").map((d) => ({ ...d })),
    Live: DEALS.filter((d) => d.status === "Live").map((d) => ({ ...d })),
  };
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {STAGES.map((s, i) => (
        <section key={s} className="rounded-[8px] bg-paper/70 p-3 ring-1 ring-charcoal/6">
          <h4 className="mb-2 flex items-center justify-between px-1 text-sm font-semibold">
            {s}
            <span className="font-mono text-[11px] text-muted">{byStage[s].length}</span>
          </h4>
          <ul className="grid gap-2">
            {byStage[s].map((d) => (
              <motion.li
                key={d.brand}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i }}
                className="rounded-lg bg-paper p-3 shadow-[0_8px_20px_-16px_rgb(0_0_0/.5)] ring-1 ring-charcoal/6"
              >
                <p className="font-semibold">{d.brand}</p>
                <p className="text-xs text-muted">{d.deliverable}</p>
                <span className={`mt-2 inline-block rounded-md px-1.5 py-0.5 text-[10px] font-bold ${TONE_BG[d.tone]}`}>{s}</span>
              </motion.li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
