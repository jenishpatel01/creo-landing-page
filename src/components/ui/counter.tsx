"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

type CounterProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
};

const fmt = (n: number, decimals: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/**
 * Counts up when scrolled into view. The server renders the final value so the
 * number is correct without JavaScript; text is written directly, not via state.
 */
export function Counter({ value, decimals = 0, prefix = "", suffix = "", duration = 1.6, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const primed = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || primed.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight) {
      el.textContent = `${prefix}${fmt(0, decimals)}${suffix}`;
      primed.current = true;
    }
  }, [decimals, prefix, suffix]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || !primed.current) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = `${prefix}${fmt(v, decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, prefix, suffix, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {prefix}
      {fmt(value, decimals)}
      {suffix}
    </span>
  );
}
