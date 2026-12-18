"use client";

import React, { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/*
 * GlowCard (spotlight card): a border + backdrop spotlight that follows the pointer.
 * Integrated from the supplied component with three changes: a "violet" glow that stays
 * in the violet hue band, the shared ::before/::after rules moved to globals.css (once per page,
 * not one <style> per card), and typed inline styles (the original assigned width/height to an object without them).
 */

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: "violet" | "blue" | "purple" | "green" | "red" | "orange";
  size?: "sm" | "md" | "lg";
  width?: string | number;
  height?: string | number;
  /** When true, ignores size and uses width/height or className. */
  customSize?: boolean;
  as?: "div" | "article" | "li";
  style?: CSSProperties;
  id?: string;
  "aria-labelledby"?: string;
}

const glowColorMap = {
  violet: { base: 255, spread: 40 },
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 },
};

const sizeMap = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
};

/*
 * One shared pointer listener for every card (instead of one per card). Pointer values are written only to
 * cards that are on screen, once per frame; a card that scrolls into view picks up the last known position.
 */
const visibleCards = new Set<HTMLElement>();
const allCards = new Set<HTMLElement>();
let pointer: { x: number; y: number } | null = null;
let raf = 0;
let observer: IntersectionObserver | null = null;
let listening = false;

function writePointer(el: HTMLElement) {
  if (!pointer) return;
  const { x, y } = pointer;
  el.style.setProperty("--x", x.toFixed(2));
  el.style.setProperty("--xp", (x / window.innerWidth).toFixed(2));
  el.style.setProperty("--y", y.toFixed(2));
  el.style.setProperty("--yp", (y / window.innerHeight).toFixed(2));
}

function onPointerMove(e: PointerEvent) {
  pointer = { x: e.clientX, y: e.clientY };
  if (raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    visibleCards.forEach(writePointer);
  });
}

function registerGlow(el: HTMLElement) {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const t = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            visibleCards.add(t);
            writePointer(t);
          } else visibleCards.delete(t);
        }
      },
      { rootMargin: "120px" },
    );
  }
  allCards.add(el);
  observer.observe(el);
  if (!listening) {
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    listening = true;
  }
  return () => {
    allCards.delete(el);
    visibleCards.delete(el);
    observer?.unobserve(el);
    if (allCards.size === 0 && listening) {
      document.removeEventListener("pointermove", onPointerMove);
      listening = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
  };
}

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = "",
  glowColor = "violet",
  size = "md",
  width,
  height,
  customSize = false,
  as: Tag = "div",
  style,
  id,
  "aria-labelledby": labelledBy,
}) => {
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    return registerGlow(el);
  }, []);

  const { base, spread } = glowColorMap[glowColor];

  const inline: CSSProperties & Record<`--${string}`, string | number> = {
    "--base": base,
    "--spread": spread,
    "--radius": "12",
    "--border": "2",
    "--backdrop": "hsl(265 60% 8% / 0.55)",
    "--backup-border": "rgb(167 139 250 / 0.16)",
    "--size": "220",
    "--outer": "1",
    "--border-size": "calc(var(--border, 2) * 1px)",
    "--spotlight-size": "calc(var(--size, 150) * 1px)",
    "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
    backgroundImage: `radial-gradient(
      var(--spotlight-size) var(--spotlight-size) at
      calc(var(--x, 0) * 1px)
      calc(var(--y, 0) * 1px),
      hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 70) * 1%) / var(--bg-spot-opacity, 0.1)), transparent
    )`,
    backgroundColor: "var(--backdrop, transparent)",
    backgroundSize: "calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))",
    backgroundPosition: "50% 50%",
    backgroundAttachment: "fixed",
    border: "var(--border-size) solid var(--backup-border)",
    position: "relative",
    ...style,
  };
  if (width !== undefined) inline.width = typeof width === "number" ? `${width}px` : width;
  if (height !== undefined) inline.height = typeof height === "number" ? `${height}px` : height;

  const sizing = customSize ? "" : `${sizeMap[size]} aspect-[3/4] grid grid-rows-[1fr_auto] gap-4 p-4`;

  return (
    <>
      <Tag
        ref={cardRef as React.Ref<never>}
        data-glow
        id={id}
        aria-labelledby={labelledBy}
        style={inline}
        className={`relative rounded-[12px] shadow-[0_1rem_2rem_-1rem_black] backdrop-blur-[5px] ${sizing} ${className}`}
      >
        <div data-glow aria-hidden="true" />
        {children}
      </Tag>
    </>
  );
};

export { GlowCard };
