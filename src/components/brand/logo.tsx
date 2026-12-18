/** CREO wordmark: uppercase pixel letters (an unmistakable C) with a violet pixel full stop. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-end gap-[5px] font-display text-[15px] leading-none tracking-[0.08em] text-charcoal ${className}`}>
      CREO
      <span aria-hidden="true" className="mb-[1px] inline-block size-[5px] bg-[#a855f7]" />
    </span>
  );
}
