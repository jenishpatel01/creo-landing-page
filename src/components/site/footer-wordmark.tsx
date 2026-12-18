"use client";

import { useRef } from "react";

/**
 * The giant CREO wordmark at the foot of the page. A violet spotlight inside the letters follows
 * the pointer; without a pointer it rests in the middle. Decorative only.
 */
export function FooterWordmark() {
  const ref = useRef<HTMLParagraphElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--mx", "50%");
    ref.current?.style.setProperty("--my", "60%");
  };

  return (
    <div onPointerMove={onMove} onPointerLeave={onLeave} className="relative mt-16 select-none sm:mt-20" aria-hidden="true">
      <p
        ref={ref}
        className="footer-wordmark text-center font-display text-[clamp(4.2rem,18vw,17rem)] leading-[0.9] tracking-[-0.02em]"
      >
        CREO
      </p>
      {/* soft reflection under the letters */}
      <div className="pointer-events-none absolute inset-x-[15%] -bottom-6 h-16 rounded-[50%] bg-[radial-gradient(closest-side,rgb(168_85_247/0.35),transparent)] blur-2xl" />
    </div>
  );
}
