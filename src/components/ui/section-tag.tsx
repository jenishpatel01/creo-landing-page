type Tone = "coral" | "butter" | "mint" | "lavender" | "ink" | "paper";

const TONES: Record<Tone, string> = {
  coral: "bg-grad text-white",
  butter: "bg-grad text-white",
  mint: "bg-grad text-white",
  lavender: "bg-grad text-white",
  ink: "bg-grad text-white",
  paper: "bg-grad text-white",
};

/** Numbered eyebrow label used at the top of sections. */
export function SectionTag({ n, children, tone = "coral", className = "" }: { n?: string; children: React.ReactNode; tone?: Tone; className?: string }) {
  return (
    <p className={`label inline-flex items-center gap-2.5 ${className}`}>
      {n && <span className={`notch px-2 py-1 font-bold ${TONES[tone]}`}>{n}</span>}
      <span>{children}</span>
    </p>
  );
}
