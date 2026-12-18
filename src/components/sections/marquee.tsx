import { MARQUEE_WORDS } from "@/lib/content";

const STYLES = [
  "font-display",
  "font-display text-outline",
  "font-display grad-text",
  "font-display",
  "font-display text-outline",
  "font-display grad-text",
];

function Spark({ color }: { color: string }) {
  return (
    <svg viewBox="-20 -20 40 40" className="size-[0.62em] shrink-0" aria-hidden="true">
      <path d="M0-17C2-6 6-2 17 0 6 2 2 6 0 17-2 6-6 2-17 0-6-2-2-6 0-17Z" fill={color} />
    </svg>
  );
}

function Strip({ reverse, className, spark, offset = 0 }: { reverse?: boolean; className: string; spark: string; offset?: number }) {
  const words = [...MARQUEE_WORDS.slice(offset), ...MARQUEE_WORDS.slice(0, offset)];
  const group = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-[0.5em] pr-[0.5em]" aria-hidden={hidden || undefined}>
      {[...words, ...words].map((w, i) => (
        <li key={i} className="flex items-center gap-[0.5em]">
          <span className={`uppercase leading-none ${STYLES[i % STYLES.length]}`}>{w}</span>
          <Spark color={spark} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee relative overflow-hidden py-3 sm:py-4 ${className}`}>
      <div className={`marquee-track flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

/** Two crossing tape strips moving in opposite directions. Pauses on hover. */
export function Marquee() {
  return (
    <section aria-label="Create, plan, publish, connect, analyze, grow" className="relative overflow-clip py-16 sm:py-24">
      {/* no rules between rows; the edges fade out instead */}
      <div className="relative text-[clamp(20px,3.6vw,48px)] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <Strip className="text-charcoal" spark="var(--g2)" />
        <Strip reverse offset={3} className="text-charcoal/45 [--marquee-duration:46s] [--outline-color:#a78bfa80]" spark="#c084fc" />
      </div>
    </section>
  );
}
