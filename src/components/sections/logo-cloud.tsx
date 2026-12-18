import type { ReactNode } from "react";

/*
 * Partner logo strip. Every brand here is invented for the template: swap LOGOS for real
 * customer logos you have permission to show. Do not drop in other companies' trademarks
 * (streaming services, social networks and so on) without their written permission.
 */

type Logo = { name: string; mark: ReactNode; font: string };

const S = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const LOGOS: Logo[] = [
  { name: "Lumenfold", font: "font-semibold tracking-tight", mark: <><circle cx="12" cy="12" r="9" {...S} /><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" /></> },
  { name: "Kilnhouse", font: "font-[Georgia,serif] italic", mark: <path d="M4 20V10l8-6 8 6v10ZM10 20v-5h4v5" {...S} /> },
  { name: "PAPERVANE", font: "font-mono text-[0.8em] tracking-[0.2em]", mark: <path d="M3 12 21 4l-6 16-3-7Z" {...S} /> },
  { name: "orbitone", font: "font-bold lowercase tracking-tight", mark: <><circle cx="12" cy="12" r="3.5" fill="currentColor" /><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-25 12 12)" {...S} /></> },
  { name: "Tidelight", font: "font-medium tracking-wide", mark: <path d="M2 14c3-3 5-3 8 0s5 3 8 0 3-2 4-1M2 19c3-3 5-3 8 0s5 3 8 0" {...S} /> },
  { name: "MONOGRAIN", font: "font-display text-[0.55em] tracking-normal", mark: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" fill="currentColor" /> },
  { name: "Quillery", font: "font-[Georgia,serif] font-semibold", mark: <path d="M20 3C10 5 6 11 5 21M20 3c-1 6-5 10-11 11M5 21l3-3" {...S} /> },
  { name: "foxglow", font: "font-extrabold lowercase tracking-tighter", mark: <path d="M4 4l4 5h8l4-5v9a8 8 0 0 1-16 0Z" {...S} /> },
];

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20" aria-hidden={hidden || undefined}>
      {LOGOS.map((l) => (
        <li key={l.name} className="flex items-center gap-2.5 whitespace-nowrap text-[22px] text-charcoal/45 transition-colors duration-300 hover:text-charcoal">
          <svg viewBox="0 0 24 24" className="size-[1.1em] shrink-0" aria-hidden="true">
            {l.mark}
          </svg>
          <span className={l.font}>{l.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function LogoCloud() {
  return (
    <section aria-labelledby="logos-title" className="relative py-14 sm:py-20">
      <p id="logos-title" className="label px-5 text-center text-charcoal/55">
        Studios and creators who plan with CREO
      </p>
      <div className="marquee relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex w-max animate-marquee [--marquee-duration:44s]">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  );
}
