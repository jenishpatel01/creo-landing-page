"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./generating-orb.module.css";
import { ORB_DEFAULTS, type GeneratingOrbOptions } from "./types";

/** Orb painted on a canvas (orbiting colour blobs, shading, highlight); text uses the same DOM wave as the CSS renderer. */
export function GeneratingOrbCanvas(props: GeneratingOrbOptions) {
  const o = { ...ORB_DEFAULTS, ...props };
  const ref = useRef<HTMLCanvasElement>(null);
  const playRef = useRef(o.playback);
  useEffect(() => {
    playRef.current = o.playback;
  }, [o.playback]);
  const { size, depth, speed, haloColor, haloColorAlt, coreColor, coreColorAlt, highlightColor } = o;

  useEffect(() => {
    const c = ref.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pad = size * 0.3; // room for the halo
    const full = size + pad * 2;
    c.width = full * dpr;
    c.height = full * dpr;
    g.scale(dpr, dpr);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cx = full / 2;
    const r = size / 2;
    let t = 0;
    let last = performance.now();
    let raf = 0;

    const draw = () => {
      g.clearRect(0, 0, full, full);
      const breathe = 0.5 + 0.5 * Math.sin(t * 0.0016);
      // halo
      const halo = g.createRadialGradient(cx, cx, r * 0.4, cx, cx, r * 1.45);
      halo.addColorStop(0, haloColor);
      halo.addColorStop(1, "transparent");
      g.globalAlpha = 0.35 + 0.35 * breathe;
      g.fillStyle = halo;
      g.fillRect(0, 0, full, full);
      const haloAlt = g.createRadialGradient(cx, cx, r * 0.3, cx, cx, r * 1.3);
      haloAlt.addColorStop(0, haloColorAlt);
      haloAlt.addColorStop(1, "transparent");
      g.globalAlpha = 0.15 + 0.45 * (1 - breathe);
      g.fillStyle = haloAlt;
      g.fillRect(0, 0, full, full);
      g.globalAlpha = 1;

      // body
      g.save();
      g.beginPath();
      g.arc(cx, cx, r, 0, Math.PI * 2);
      g.clip();
      const core = g.createRadialGradient(cx, cx + r * 0.25, 0, cx, cx, r * 1.1);
      core.addColorStop(0, coreColor);
      core.addColorStop(1, coreColorAlt);
      g.fillStyle = core;
      g.fillRect(cx - r, cx - r, size, size);
      // orbiting blobs
      g.globalCompositeOperation = "screen";
      g.filter = `blur(${size * 0.07}px)`;
      const blobs: [string, number, number][] = [
        [haloColor, 0, 0.55],
        [haloColorAlt, 2.1, 0.45],
        [coreColor, 4.2, 0.5],
      ];
      blobs.forEach(([col, phase, rr], k) => {
        const a = t * 0.00078 * speed * (k % 2 ? -1 : 1) + phase;
        const bx = cx + Math.cos(a) * r * 0.42;
        const by = cx + Math.sin(a) * r * 0.42;
        g.fillStyle = col;
        g.globalAlpha = 0.75;
        g.beginPath();
        g.arc(bx, by, r * rr, 0, Math.PI * 2);
        g.fill();
      });
      g.filter = "none";
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";
      // shade + highlight
      const shade = g.createRadialGradient(cx, cx + r * 1.2, r * 0.5, cx, cx + r * 0.2, r * 1.6);
      shade.addColorStop(0, "transparent");
      shade.addColorStop(1, `rgba(0,0,0,${0.5 * depth})`);
      g.fillStyle = shade;
      g.fillRect(cx - r, cx - r, size, size);
      const hl = g.createRadialGradient(cx - r * 0.25, cx - r * 0.55, 0, cx - r * 0.25, cx - r * 0.55, r * 0.5);
      hl.addColorStop(0, highlightColor);
      hl.addColorStop(1, "transparent");
      g.globalAlpha = 0.25 + 0.3 * depth;
      g.fillStyle = hl;
      g.fillRect(cx - r, cx - r, size, size);
      g.restore();
      g.globalAlpha = 1;
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = now - last;
      last = now;
      if (playRef.current === "play") t += dt;
      draw();
    };
    if (reduce) draw();
    else raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [size, depth, speed, haloColor, haloColorAlt, coreColor, coreColorAlt, highlightColor]);

  const vars = {
    "--size": `${o.size}px`,
    "--duration": `${o.duration}ms`,
    "--stagger": `${o.stagger}ms`,
    "--pop": o.pop,
    "--rest": o.restOpacity,
    "--text-size": o.textSize,
    "--tracking": o.tracking,
    "--text": o.textColor,
  } as CSSProperties;

  return (
    <div role="status" aria-label={props.label ?? o.text} className={`${styles.root} ${o.playback === "pause" ? styles.paused : ""} ${props.className ?? ""}`} style={vars}>
      <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", width: o.size * 1.6, height: o.size * 1.6, left: "50%", top: "50%", transform: "translate(-50%,-50%)" }} />
      {o.showText && (
        <span aria-hidden="true" className={styles.text}>
          {Array.from(o.text).map((ch, i) => (
            <span key={i} className={styles.letter} style={{ "--i": i } as CSSProperties}>
              {ch}
            </span>
          ))}
        </span>
      )}
    </div>
  );
}
