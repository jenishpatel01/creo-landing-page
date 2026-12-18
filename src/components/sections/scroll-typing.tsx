"use client";

import { useEffect, useRef } from "react";
import { TYPING } from "@/lib/content";

/*
 * Scroll-driven typing → strike-through → reassurance → pixel headline.
 * Everything is a pure function of p (0..1 progress through the section),
 * so scrolling back up reverses it. Updates run through requestAnimationFrame.
 */

const TYPE: [number, number][] = [
  [0.02, 0.1],
  [0.16, 0.26],
  [0.28, 0.38],
  [0.4, 0.5],
];
const CURSOR_OFF = 0.56;
const STRIKE: [number, number][] = [
  [0.56, 0.62],
  [0.6, 0.66],
  [0.64, 0.7],
  [0.68, 0.74],
];
const OKAY: [number, number] = [0.74, 0.78];
const WIPE: [number, number] = [0.8, 0.92];
const WIPE_STEPS = 12;
const AUTO_TYPE_MS = 750;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, [a, b]: [number, number]) => clamp01((p - a) / (b - a));

export function ScrollTyping() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const textRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const okayRef = useRef<HTMLParagraphElement>(null);
  const headRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cursor = cursorRef.current;
    const okay = okayRef.current;
    const head = headRef.current;
    if (!section || !cursor || !okay || !head) return;
    const lines = lineRefs.current.filter(Boolean) as HTMLParagraphElement[];
    const texts = textRefs.current.filter(Boolean) as HTMLSpanElement[];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let autoStart = 0; // timestamp when line 1 started auto-typing, 0 = not started
    let lastCursorLine = -1;

    const render = (now: number) => {
      frame = 0;
      if (reduce.matches) {
        apply(1, 1);
        return;
      }
      const r = section.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? clamp01(-r.top / span) : 0;

      // Line 1 also types itself once the section top passes 60% of the viewport.
      if (r.top < window.innerHeight * 0.6) {
        if (!autoStart) autoStart = now;
      } else autoStart = 0;
      const auto = autoStart ? clamp01((now - autoStart) / AUTO_TYPE_MS) : 0;

      apply(p, auto);
      if (autoStart && auto < 1) schedule();
    };

    const apply = (p: number, auto: number) => {
      let current = 0;
      TYPING.lines.forEach((text, i) => {
        let t = range(p, TYPE[i]);
        if (i === 0) t = Math.max(t, auto);
        const shown = text.slice(0, Math.round(text.length * t));
        if (texts[i].textContent !== shown) texts[i].textContent = shown;
        if (t > 0) current = i;
        const s = range(p, STRIKE[i]);
        lines[i].style.setProperty("--strike", s.toFixed(3));
        lines[i].style.opacity = String(1 - 0.65 * s);
      });

      // One block cursor, after the line being typed; hidden once striking starts.
      const showCursor = p < CURSOR_OFF;
      cursor.style.visibility = showCursor ? "visible" : "hidden";
      if (current !== lastCursorLine) {
        lines[current].appendChild(cursor);
        lastCursorLine = current;
      }

      okay.style.opacity = String(range(p, OKAY));
      const w = Math.round(range(p, WIPE) * WIPE_STEPS) / WIPE_STEPS;
      head.style.clipPath = `inset(0 ${((1 - w) * 100).toFixed(2)}% 0 0)`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onPref = () => schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", onPref);
    schedule();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", onPref);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const fullText = [...TYPING.lines, TYPING.okay, TYPING.headline].join(" ");

  return (
    <section ref={sectionRef} id="story" aria-label="Why CREO" className="typing-section relative bg-[#030303]">
      <div className="typing-stage sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8 [container-type:inline-size]">
          <p className="mb-6 inline-flex items-center gap-3 rounded-full bg-[#a855f714] py-1.5 pl-2.5 pr-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#d8b4fe] ring-1 ring-[#a855f740] sm:mb-8 sm:text-[12px]">
            <span className="flex items-center gap-1.5 rounded-full bg-[#ef44441f] px-2 py-0.5 text-[#fca5a5]">
              <span aria-hidden="true" className="live-dot size-[7px] rounded-full bg-[#ef4444]" />
              Rec
            </span>
            {TYPING.label}
          </p>
          <p className="sr-only">{fullText}</p>
          <div aria-hidden="true">
            {TYPING.lines.map((_, i) => (
              <p
                key={i}
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                className="typing-line"
              >
                <span
                  ref={(el) => {
                    textRefs.current[i] = el;
                  }}
                />
              </p>
            ))}
            <span ref={cursorRef} className="typing-cursor" />
            <p ref={okayRef} className="typing-line mt-[0.5em] opacity-0">
              {TYPING.okay}
            </p>
            <p
              ref={headRef}
              className="mt-[0.35em] whitespace-nowrap font-[family-name:var(--font-pixel)] uppercase leading-none text-[#a855f7]"
              style={{ fontSize: `calc(92cqw / ${TYPING.headline.length})`, clipPath: "inset(0 100% 0 0)" }}
            >
              {TYPING.headline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
