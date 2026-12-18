"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type KeyboardEvent } from "react";
import { Icon, type IconName } from "@/components/ui/icons";
import { ClipReveal, Reveal } from "@/components/ui/reveal";
import { SectionTag } from "@/components/ui/section-tag";
import { AnalyticsPanel, CalendarPanel, CollabsPanel, LibraryPanel, OverviewPanel } from "./panels";

const TABS: { id: string; label: string; icon: IconName; Panel: () => React.JSX.Element }[] = [
  { id: "overview", label: "Overview", icon: "grid", Panel: OverviewPanel },
  { id: "calendar", label: "Calendar", icon: "calendar", Panel: CalendarPanel },
  { id: "analytics", label: "Analytics", icon: "chart", Panel: AnalyticsPanel },
  { id: "library", label: "Library", icon: "folder", Panel: LibraryPanel },
  { id: "collabs", label: "Collabs", icon: "handshake", Panel: CollabsPanel },
];

export function Showcase() {
  const [tab, setTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const leftY = useTransform(scrollYProgress, [0, 1], [120, -160]);
  const rightY = useTransform(scrollYProgress, [0, 1], [200, -120]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = TABS.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = tab === last ? 0 : tab + 1;
    if (e.key === "ArrowLeft") next = tab === 0 ? last : tab - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  const Active = TABS[tab].Panel;

  return (
    <section
      ref={sectionRef}
      id="product"
      aria-labelledby="product-title"
      className="relative z-10 overflow-clip border-t border-[#a78bfa26] pb-28 pt-24 sm:pt-32"
    >
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <SectionTag n="01" tone="mint" className="text-charcoal/70">
              The product
            </SectionTag>
            <h2 id="product-title" className="mt-6 font-display text-[clamp(24px,4.4vw,58px)] uppercase leading-[1.35] tracking-display">
              Everything you create.
              <span className="block grad-text">All in one place.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-md text-lg leading-relaxed text-charcoal/75">
              Your calendar, files, partnerships and numbers share one workspace, so the work around your work stops getting in the way.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16">
          {/* floating cards with their own scroll speed */}
          <motion.div style={{ y: leftY }} className="absolute -left-6 top-24 z-20 hidden w-56 xl:block" aria-hidden="true">
            <div className="-rotate-6 rounded-[8px] bg-paper p-4 text-charcoal shadow-float">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <Icon name="check" size={16} strokeWidth={3} /> Draft saved
              </p>
              <p className="mt-1 text-xs text-charcoal/70">“Spring palette” reel, version 3</p>
            </div>
          </motion.div>
          <motion.div style={{ y: rightY }} className="absolute -right-8 top-[48%] z-20 hidden w-64 xl:block" aria-hidden="true">
            <div className="rotate-[5deg] rounded-[8px] bg-paper p-4 text-charcoal shadow-float">
              <p className="label text-muted">Collab update</p>
              <p className="mt-1.5 text-sm font-semibold">Nova Paints approved draft 2</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-charcoal/10">
                <span className="block h-full w-[70%] bg-grad" />
              </div>
            </div>
          </motion.div>

          <ClipReveal className="relative z-10">
            <div className="overflow-hidden rounded-[12px] bg-cream-2 text-charcoal shadow-float">
              {/* app chrome */}
              <div className="flex flex-wrap items-center gap-3 border-b border-line bg-paper px-4 py-3 sm:px-5">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="size-3 rounded-full bg-coral" />
                  <span className="size-3 rounded-full bg-butter" />
                  <span className="size-3 rounded-full bg-mint" />
                </span>
                <span className="font-display-wide text-lg tracking-tightish">creo</span>
                <span className="ml-auto hidden h-9 w-64 items-center gap-2 rounded-xl bg-cream px-3 text-sm text-muted md:flex">
                  <Icon name="search" size={15} /> Search ideas, posts, files
                </span>
                <span className="label rounded-lg bg-butter-soft px-2 py-1 text-[10px] text-[#d8b4fe]">Sample data</span>
              </div>

              <div className="p-3 sm:p-5">
                <div
                  role="tablist"
                  aria-label="Dashboard views"
                  onKeyDown={onKey}
                  className="no-scrollbar -mx-1 mb-4 flex gap-1 overflow-x-auto px-1 pb-1"
                >
                  {TABS.map((t, i) => (
                    <button
                      key={t.id}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      role="tab"
                      type="button"
                      id={`tab-${t.id}`}
                      aria-selected={tab === i}
                      aria-controls={`panel-${t.id}`}
                      tabIndex={tab === i ? 0 : -1}
                      onClick={() => setTab(i)}
                      className={`relative flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${tab === i ? "text-white" : "text-charcoal/70 hover:text-charcoal"}`}
                    >
                      {tab === i && (
                        <motion.span layoutId="dash-tab" className="notch absolute inset-0 bg-grad" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                      )}
                      <span className="relative flex items-center gap-2">
                        <Icon name={t.icon} size={15} />
                        {t.label}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="min-h-[520px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={TABS[tab].id}
                      id={`panel-${TABS[tab].id}`}
                      role="tabpanel"
                      aria-labelledby={`tab-${TABS[tab].id}`}
                      tabIndex={0}
                      initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-lg outline-none"
                    >
                      <Active />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}
