"use client";

import { useEffect, useRef } from "react";
import { WORKFLOW_STEPS } from "@/lib/content";
import { getGsap } from "@/lib/gsap";
import { Reveal } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { GlowCard } from "@/components/ui/spotlight-card";

const ACCENT: Record<string, string> = { butter: "var(--butter)", coral: "var(--coral)", mint: "var(--mint)" };

/* Pixel sprites (16 x 12): # light outline, a to d violet ramp, z pale accent. */
const SPRITES: string[][] = [
  [
    "................",
    ".#####..........",
    ".#aaaa#########.",
    ".#aaaaaaaaaaaa#.",
    ".##############.",
    ".#bbbbbbbbbbbb#.",
    ".#bbbbbbbbbbbb#.",
    ".#bbb######bbb#.",
    ".#bbbbbbbbbbbb#.",
    ".#bbbbbbbbbbbb#.",
    ".##############.",
    "................",
  ],
  [
    "..............##",
    "............##a#",
    "..........##aaa#",
    "........##aaaa#.",
    "......##aaaaab#.",
    "....##aaaaabb#..",
    "..##aaaaaabbb#..",
    "##aaaaaabbbb#...",
    "..####bbbbbb#...",
    "......#bbbb#....",
    ".......#bb#.....",
    "........##......",
  ],
  [
    ".............#..",
    "............###.",
    "...........#####",
    ".........aa..#..",
    ".........aa..#..",
    "......bb.aa..#..",
    "......bb.aa..#..",
    "...cc.bb.aa..#..",
    "...cc.bb.aa..#..",
    "dd.cc.bb.aa..#..",
    "dd.cc.bb.aa..#..",
    "################",
  ],
];
const PIXEL: Record<string, string> = { "#": "#e9d5ff", a: "#a855f7", b: "#7c3aed", c: "#6d28d9", d: "#5b21b6" };

function Sprite({ i }: { i: number }) {
  const rows = SPRITES[i] ?? SPRITES[0];
  return (
    <svg viewBox="0 0 16 12" className="h-24 w-32" shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        Array.from(row).map((ch, x) => (PIXEL[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={PIXEL[ch]} /> : null)),
      )}
    </svg>
  );
}

export function Workflow() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const ghostRef = useRef<SVGPathElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    const ghost = ghostRef.current;
    const svg = svgRef.current;
    if (!wrap || !path || !ghost || !svg) return;
    const { ScrollTrigger } = getGsap();
    const markers = Array.from(wrap.querySelectorAll<HTMLElement>("[data-marker]"));
    let length = 1;
    let progress = 0;

    const build = () => {
      const box = wrap.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      const pts = markers.map((m) => {
        const r = m.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      });
      const vertical = pts.length > 1 && Math.abs(pts[1].x - pts[0].x) < 20;
      let d = `M${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        if (vertical) {
          const bow = i % 2 ? 46 : -46;
          d += ` C${a.x + bow} ${a.y + (b.y - a.y) * 0.35} ${b.x + bow} ${a.y + (b.y - a.y) * 0.65} ${b.x} ${b.y}`;
        } else {
          const mx = (a.x + b.x) / 2;
          d += ` C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
        }
      }
      path.setAttribute("d", d);
      ghost.setAttribute("d", d);
      length = path.getTotalLength() || 1;
      path.style.strokeDasharray = `${length}`;
      paint();
    };

    const paint = () => {
      path.style.strokeDashoffset = String(length * (1 - progress));
      markers.forEach((m, i) => {
        const need = markers.length === 1 ? 0 : i / (markers.length - 1);
        m.classList.toggle("is-on", progress >= need - 0.02);
      });
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = ScrollTrigger.create({
      trigger: wrap,
      start: "top 70%",
      end: "bottom 60%",
      onUpdate: (self) => {
        progress = reduce ? 1 : self.progress;
        paint();
      },
    });
    progress = reduce ? 1 : st.progress;
    build();
    const ro = new ResizeObserver(build);
    ro.observe(wrap);
    return () => {
      st.kill();
      ro.disconnect();
    };
  }, []);

  return (
    <section id="workflow" aria-labelledby="workflow-title" className="relative overflow-clip py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <SectionTag n="04" tone="coral" className="text-charcoal/70">
            Workflow
          </SectionTag>
          <h2 id="workflow-title" className="mt-6 font-display text-[clamp(23px,4.2vw,53px)] uppercase leading-[1.35] tracking-display">
            From first idea to <span className="grad-text">what&apos;s next.</span>
          </h2>
        </Reveal>

        <div ref={wrapRef} className="relative mt-16 sm:mt-20">
          <svg ref={svgRef} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <path ref={ghostRef} fill="none" stroke="var(--charcoal)" strokeOpacity=".18" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
            <path ref={pathRef} fill="none" stroke="var(--charcoal)" strokeWidth="4" strokeLinecap="round" />
          </svg>

          <ol className="relative grid gap-14 md:grid-cols-3 md:gap-8">
            {WORKFLOW_STEPS.map((s, i) => (
              <li key={s.n} className={`relative pl-20 md:pl-0 ${i === 1 ? "md:mt-40" : i === 2 ? "md:mt-16" : ""}`}>
                <span
                  data-marker
                  className="workflow-marker absolute left-0 top-0 z-10 grid size-14 place-items-center rounded-full bg-paper font-display-wide text-lg ring-4 ring-cream md:relative md:mb-6"
                  style={{ ["--accent" as string]: ACCENT[s.accent] }}
                >
                  {s.n}
                </span>
                <Reveal delay={i * 0.12}>
                  <GlowCard customSize className="p-5" style={{ ["--backdrop" as string]: "hsl(265 55% 5%)" }}>
                    <div className="grid h-40 place-items-center rounded-[8px] bg-[#07040c] bg-[radial-gradient(#a78bfa26_1px,transparent_1px)] bg-[size:12px_12px] ring-1 ring-inset ring-[#a78bfa1f]">
                      <Sprite i={i} />
                    </div>
                    <h3 className="mt-5 font-display text-xl uppercase leading-none tracking-display">{s.title}</h3>
                    <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">{s.body}</p>
                  </GlowCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
