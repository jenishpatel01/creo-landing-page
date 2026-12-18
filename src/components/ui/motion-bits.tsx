"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-reduced-motion";

/** Stepped easing: the pixel "wipe" look used by the typing headline. */
const stepped = (n: number) => (t: number) => Math.min(1, Math.floor(t * n) / n);

/** Wipes inline text in from the left in hard pixel steps when it scrolls into view. */
export function StepReveal({ children, className = "", delay = 0, steps = 10 }: { children: ReactNode; className?: string; delay?: number; steps?: number }) {
  const reduce = usePrefersReducedMotion();
  if (reduce) return <span className={className}>{children}</span>;
  // The in-view trigger sits on an unclipped wrapper: a fully clipped element never counts as intersecting.
  return (
    <motion.span className="inline-block" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
      <motion.span
        className={`inline-block ${className}`}
        variants={{
          hidden: { clipPath: "inset(0 100% 0 0)" },
          show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 0.9, delay, ease: stepped(steps) } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/** Subtle 3D tilt toward the pointer. Off for touch and reduced motion. */
export function Tilt({ children, className = "", max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = usePrefersReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 160, damping: 18 });
  const sy = useSpring(py, { stiffness: 160, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div className={`[perspective:900px] ${className}`} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div className="h-full [transform-style:preserve-3d]" style={reduce ? undefined : { rotateX, rotateY }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Two-digit counter that scrambles through random digits before settling, once, when in view. */
export function ScrambleNumber({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = usePrefersReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      if (n >= 9) {
        setShown(value);
        window.clearInterval(id);
        return;
      }
      setShown(value.replace(/\d/g, () => String(Math.floor(Math.random() * 10))));
    }, 55);
    return () => window.clearInterval(id);
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
