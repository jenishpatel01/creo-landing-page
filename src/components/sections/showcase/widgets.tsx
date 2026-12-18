"use client";

import { motion } from "framer-motion";
import { Photo } from "@/components/ui/photo";
import type { ImgKey } from "@/lib/images";
import { useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icons";
import { PlatformBadge } from "@/components/ui/platform-badge";
import { Counter } from "@/components/ui/counter";
import { PLATFORMS } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Widget({ title, icon, action, children, className = "" }: { title: string; icon: IconName; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-[8px] bg-paper p-4 ring-1 ring-charcoal/6 transition-shadow duration-300 hover:shadow-[0_14px_30px_-20px_rgb(0_0_0/.45)] ${className}`}>
      <header className="mb-3 flex items-center justify-between gap-2">
        <h4 className="flex items-center gap-2 text-sm font-semibold">
          <span className="grid size-7 place-items-center rounded-lg bg-cream">
            <Icon name={icon} size={15} />
          </span>
          {title}
        </h4>
        {action}
      </header>
      {children}
    </section>
  );
}

/* ---------- creator overview ---------- */
export function CreatorOverview() {
  return (
    <Widget title="Creator overview" icon="user">
      <div className="flex items-center gap-3">
        <span className="relative size-12 shrink-0 overflow-hidden rounded-lg ring-1 ring-[#a78bfa40]">
          <Photo name="portraitSol" sizes="48px" decorative />
        </span>
        <div>
          <p className="font-semibold leading-tight">Studio Sol</p>
          <p className="font-mono text-[11px] text-muted">@studiosol · 4 channels</p>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          { k: "Audience", v: 48.2, s: "k", d: 1 },
          { k: "Posts / mo", v: 26, s: "", d: 0 },
          { k: "Avg. saves", v: 312, s: "", d: 0 },
        ].map((x) => (
          <div key={x.k} className="rounded-xl bg-cream px-1 py-2">
            <dd className="font-display-wide text-lg leading-none">
              <Counter value={x.v} decimals={x.d} suffix={x.s} />
            </dd>
            <dt className="mt-1 font-mono text-[10px] text-muted">{x.k}</dt>
          </div>
        ))}
      </dl>
    </Widget>
  );
}

/* ---------- week calendar ---------- */
const WEEK = [
  { d: "M", n: 9, items: ["var(--butter)"] },
  { d: "T", n: 10, items: ["var(--coral)", "var(--mint)"] },
  { d: "W", n: 11, items: [] },
  { d: "T", n: 12, items: ["var(--lavender)"] },
  { d: "F", n: 13, items: ["var(--coral)", "var(--butter)", "var(--mint)"] },
  { d: "S", n: 14, items: ["var(--mint)"] },
  { d: "S", n: 15, items: [] },
];

export function WeekCalendar() {
  return (
    <Widget title="Content calendar" icon="calendar" action={<span className="font-mono text-[11px] text-muted">Week 24</span>}>
      <div className="grid grid-cols-7 gap-1.5">
        {WEEK.map((w, i) => (
          <div key={i} className={`flex min-h-[72px] flex-col items-center gap-1 rounded-xl py-2 ${i === 4 ? "bg-charcoal text-cream" : "bg-cream"}`}>
            <span className="font-mono text-[10px] opacity-70">{w.d}</span>
            <span className="text-sm font-bold">{w.n}</span>
            <span className="mt-auto flex flex-wrap justify-center gap-0.5 px-1">
              {w.items.map((c, j) => (
                <span key={j} className="size-2 rounded-full" style={{ background: c }} />
              ))}
            </span>
          </div>
        ))}
      </div>
    </Widget>
  );
}

/* ---------- scheduled posts ---------- */
const SCHEDULED = [
  { t: "Process reel: ink to colour", when: "Today · 18:00", p: ["IG", "TT"], c: "var(--coral)" },
  { t: "Q&A: how I price commissions", when: "Fri · 12:30", p: ["YT"], c: "var(--lavender)" },
  { t: "Monthly studio letter", when: "Sun · 09:00", p: ["NL"], c: "var(--mint)" },
];

export function ScheduledPosts() {
  return (
    <Widget title="Scheduled posts" icon="clock" action={<span className="rounded-lg bg-mint-soft px-2 py-1 text-[11px] font-semibold text-mint-deep">3 queued</span>}>
      <ul className="grid gap-2">
        {SCHEDULED.map((s) => (
          <li key={s.t} className="flex items-center gap-3 rounded-xl bg-cream p-2">
            <span className="h-10 w-1.5 shrink-0 rounded-full" style={{ background: s.c }} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{s.t}</p>
              <p className="font-mono text-[11px] text-muted">{s.when}</p>
            </div>
            <span className="flex gap-1">
              {s.p.map((p) => (
                <PlatformBadge key={p} short={p} size={20} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Widget>
  );
}

/* ---------- connections (interactive toggles) ---------- */
export function Connections() {
  const [on, setOn] = useState<Record<string, boolean>>({ IG: true, YT: true, TT: true, IN: false, NL: true });
  const count = Object.values(on).filter(Boolean).length;
  return (
    <Widget title="Connected platforms" icon="link" action={<span className="font-mono text-[11px] text-muted">{count}/5</span>}>
      <ul className="grid gap-1.5">
        {PLATFORMS.map((p) => (
          <li key={p.short} className="flex items-center gap-2.5 rounded-xl px-1 py-1">
            <PlatformBadge short={p.short} size={24} />
            <span className="flex-1 text-sm font-medium">{p.name}</span>
            <button
              type="button"
              role="switch"
              aria-checked={on[p.short]}
              aria-label={`${p.name} connection`}
              onClick={() => setOn((s) => ({ ...s, [p.short]: !s[p.short] }))}
              className={`relative h-6 w-10 rounded-full transition-colors duration-300 ${on[p.short] ? "bg-mint-deep" : "bg-charcoal/20"}`}
            >
              <motion.span
                className="absolute top-1 left-1 block size-4 rounded-full bg-paper shadow"
                animate={{ x: on[p.short] ? 16 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </li>
        ))}
      </ul>
    </Widget>
  );
}

/* ---------- engagement chart ---------- */
const SERIES = [22, 28, 25, 34, 31, 40, 38, 47, 44, 52, 58, 55, 63, 71];

export function areaPath(values: readonly number[], w: number, h: number, pad = 4) {
  const max = Math.max(...values) * 1.1;
  const step = w / (values.length - 1);
  const pts = values.map((v, i) => [i * step, h - pad - (v / max) * (h - pad * 2)] as const);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C${cx} ${y0} ${cx} ${y1} ${x1} ${y1}`;
  }
  return { line: d, area: `${d} V${h} H0Z`, pts };
}

export function EngagementChart({ tall = false }: { tall?: boolean }) {
  const h = tall ? 160 : 96;
  const { line, area, pts } = areaPath(SERIES, 320, h);
  const last = pts[pts.length - 1];
  return (
    <Widget
      title="Engagement"
      icon="chart"
      action={
        <span className="rounded-lg bg-butter-soft px-2 py-1 font-mono text-[11px] font-bold">
          +<Counter value={18.4} decimals={1} suffix="%" />
        </span>
      }
    >
      <svg viewBox={`0 0 320 ${h}`} className="w-full overflow-visible" style={{ height: h }} role="img" aria-label="Engagement rising over the last 14 days (sample data)">
        <defs>
          <linearGradient id={`eng-${h}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--butter)" stopOpacity=".75" />
            <stop offset="1" stopColor="var(--butter)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="0" x2="320" y1={h * g} y2={h * g} stroke="var(--line)" strokeDasharray="3 5" />
        ))}
        <motion.path d={area} fill={`url(#eng-${h})`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.5 }} />
        <motion.path
          d={line}
          fill="none"
          stroke="var(--charcoal)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE }}
        />
        <motion.circle cx={last[0]} cy={last[1]} r="5" fill="var(--coral)" stroke="var(--paper)" strokeWidth="2.5" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.3, type: "spring" }} />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-muted">
        <span>2 weeks ago</span>
        <span>Today</span>
      </div>
    </Widget>
  );
}

/* ---------- recent activity ---------- */
const ACTIVITY = [
  { who: "You", what: "moved “Studio tour” to Thursday", c: "var(--butter)", t: "2m" },
  { who: "Nova Paints", what: "approved draft 2 of the spring post", c: "var(--mint)", t: "1h" },
  { who: "Assistant", what: "suggested 3 hooks for your next reel", c: "var(--lavender)", t: "3h" },
];

export function RecentActivity() {
  return (
    <Widget title="Recent activity" icon="bell">
      <ol className="grid gap-2.5">
        {ACTIVITY.map((a) => (
          <li key={a.what} className="flex gap-2.5 text-[13px] leading-snug">
            <span className="mt-1 size-2.5 shrink-0 rounded-full" style={{ background: a.c }} />
            <span className="flex-1">
              <b className="font-semibold">{a.who}</b> {a.what}
            </span>
            <span className="font-mono text-[10px] text-muted">{a.t}</span>
          </li>
        ))}
      </ol>
    </Widget>
  );
}

/* ---------- asset library ---------- */
export const ASSETS = [
  { name: "inks-closeup.mp4", kind: "film" as const, img: "inkMarble" as ImgKey },
  { name: "palette-v3.png", kind: "image" as const, img: "neonGradient" as ImgKey },
  { name: "thumb-ideas.fig", kind: "layers" as const, img: "tealRibbon" as ImgKey },
  { name: "voiceover.wav", kind: "play" as const, img: "micNeon" as ImgKey },
  { name: "moodboard.png", kind: "image" as const, img: "particles" as ImgKey },
  { name: "brief-nova.pdf", kind: "file" as const, img: "darkGlow" as ImgKey },
];

export function AssetLibrary({ count = 4 }: { count?: number }) {
  return (
    <Widget title="Creative library" icon="folder" action={<span className="font-mono text-[11px] text-muted">1.8 GB</span>}>
      <ul className="grid grid-cols-4 gap-1.5">
        {ASSETS.slice(0, count).map((a) => (
          <li key={a.name} className="group relative aspect-square overflow-hidden rounded-xl" title={a.name}>
            <Photo name={a.img} sizes="120px" decorative className="transition-transform duration-500 group-hover:scale-110" />
            <span className="absolute bottom-1 left-1 grid size-5 place-items-center rounded-[5px] bg-[#0b0713cc] text-[#e9d5ff]">
              <Icon name={a.kind} size={11} />
            </span>
            <span className="sr-only">{a.name}</span>
          </li>
        ))}
      </ul>
    </Widget>
  );
}

/* ---------- brand collaborations ---------- */
export const DEALS = [
  { brand: "Nova Paints", deliverable: "2 reels + 1 story", status: "In review", tone: "butter", progress: 0.7 },
  { brand: "Field Notes Co.", deliverable: "Long-form video", status: "Drafting", tone: "lavender", progress: 0.35 },
  { brand: "Kiln Coffee", deliverable: "3 posts", status: "Live", tone: "mint", progress: 1 },
] as const;

export const TONE_BG: Record<string, string> = {
  butter: "bg-butter-soft text-[#d8b4fe]",
  lavender: "bg-lavender-soft text-lavender-deep",
  mint: "bg-mint-soft text-mint-deep",
  coral: "bg-coral-soft text-coral-deep",
};

export function Collaborations() {
  return (
    <Widget title="Brand collaborations" icon="handshake">
      <ul className="grid gap-2">
        {DEALS.map((d) => (
          <li key={d.brand} className="rounded-xl bg-cream p-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold">{d.brand}</p>
              <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${TONE_BG[d.tone]}`}>{d.status}</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-charcoal/10">
              <motion.span
                className="block h-full origin-left rounded-full bg-charcoal"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: d.progress }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
              />
            </div>
          </li>
        ))}
      </ul>
    </Widget>
  );
}
