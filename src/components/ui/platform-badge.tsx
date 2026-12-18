import { PLATFORMS } from "@/lib/content";

type Short = (typeof PLATFORMS)[number]["short"];

/** Neutral platform marker (initials, not trademarked logos). */
export function PlatformBadge({ short, size = 22 }: { short: Short | string; size?: number }) {
  const p = PLATFORMS.find((x) => x.short === short);
  return (
    <span
      title={p?.name}
      className="inline-grid shrink-0 place-items-center rounded-[7px] font-mono font-bold text-paper"
      style={{ width: size, height: size, fontSize: size * 0.38, background: p?.color ?? "var(--charcoal)" }}
    >
      <span aria-hidden="true">{short}</span>
      <span className="sr-only">{p?.name ?? short}</span>
    </span>
  );
}
