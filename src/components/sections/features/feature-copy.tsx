import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";

type Props = {
  n: string;
  kicker: string;
  title: ReactNode;
  body: string;
  points?: string[];
  tone?: "light" | "dark";
  className?: string;
};

/** Shared copy block for feature compositions (layouts differ per feature). */
export function FeatureCopy({ n, kicker, title, body, points = [], tone = "light", className = "" }: Props) {
  void tone;
  const dark = false;
  return (
    <Reveal className={className}>
      <p className={`label flex items-center gap-3 ${dark ? "text-cream/70" : "text-charcoal/70"}`}>
        <span className={`notch grid h-7 place-items-center px-2 font-bold text-white ${dark ? "" : "bg-grad"}`}>{n}</span>
        {kicker}
      </p>
      <h3 className="mt-5 font-display text-[clamp(19px,2.8vw,35px)] uppercase leading-[1.35] tracking-display">{title}</h3>
      <p className={`mt-5 max-w-md text-lg leading-relaxed ${dark ? "text-cream/75" : "text-charcoal/75"}`}>{body}</p>
      {points.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">
          {points.map((p) => (
            <li key={p} className={`rounded-xl px-3 py-1.5 text-sm font-semibold ${dark ? "bg-cream/10 text-cream" : "bg-charcoal/8 text-charcoal"}`}>
              {p}
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  );
}
