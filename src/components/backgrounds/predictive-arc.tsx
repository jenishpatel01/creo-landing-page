"use client";

/*
 * Predictive Arc background, from ThreeUI (github.com/MengTo/threeui).
 * MIT License, Copyright (c) 2026 Meng To. See THREEUI-LICENSE.txt in the project root.
 * The drawing maths is in arc-renderer.ts. Here it runs in a Web Worker on an OffscreenCanvas so the
 * animation never takes main-thread time from scrolling, hover effects or the cursor. Browsers without
 * OffscreenCanvas draw it on the main thread at 30 fps instead. prefers-reduced-motion gets one still frame.
 */

import { useEffect, useRef } from "react";
import { createArcRenderer, PREDICTIVE_ARC_DEFAULTS, type ArcOptions } from "./arc-renderer";

export { PREDICTIVE_ARC_DEFAULTS };

export function PredictiveArc({ className = "", options }: { className?: string; options?: Partial<ArcOptions> }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const opts = useRef<ArcOptions>({ ...PREDICTIVE_ARC_DEFAULTS, ...options });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const o = opts.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = () => {
      const b = host.getBoundingClientRect();
      return { w: b.width, h: b.height, dpr: window.devicePixelRatio || 1 };
    };
    const newCanvas = () => {
      const canvas = document.createElement("canvas");
      canvas.style.cssText = "position:absolute;inset:0;display:block;width:100%;height:100%";
      if (o.hue !== 0 || o.saturation !== 1) canvas.style.filter = `hue-rotate(${o.hue}deg) saturate(${o.saturation})`;
      host.appendChild(canvas);
      return canvas;
    };

    let visible = true;
    let disposed = false;
    let worker = null as Worker | null;
    let canvas = null as HTMLCanvasElement | null;
    let stopFallback = () => {};
    let setPlaying: (on: boolean) => void = () => {};

    const startMainThread = () => {
      canvas = newCanvas();
      const renderer = createArcRenderer(canvas, o);
      if (!renderer) {
        canvas.remove();
        return;
      }
      let frame = 0;
      let last = 0;
      const resize = () => {
        const s = size();
        renderer.resize(s.w, s.h, s.dpr);
        renderer.render(0);
      };
      const tick = (t: number) => {
        frame = requestAnimationFrame(tick);
        if (t - last < 30) return; // ~30 fps
        const step = last ? Math.min(3, Math.max(1, Math.round((t - last) / 16.67))) : 2;
        last = t;
        renderer.render(step);
      };
      setPlaying = (on) => {
        if (on && !reduce && !frame && !document.hidden) frame = requestAnimationFrame(tick);
        if (!on && frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();
      setPlaying(visible);
      stopFallback = () => {
        setPlaying(false);
        ro.disconnect();
      };
    };

    const startWorker = () => {
      canvas = newCanvas();
      const s = size();
      const offscreen = canvas.transferControlToOffscreen();
      worker = new Worker(new URL("./predictive-arc.worker.ts", import.meta.url), { type: "module" });
      worker.onerror = () => {
        // the worker could not start: draw on the main thread with a fresh canvas
        worker?.terminate();
        worker = null;
        canvas?.remove();
        if (!disposed) startMainThread();
      };
      worker.postMessage({ type: "init", canvas: offscreen, options: o, w: s.w, h: s.h, dpr: s.dpr, animate: !reduce }, [offscreen]);
      const ro = new ResizeObserver(() => {
        const n = size();
        worker?.postMessage({ type: "resize", w: n.w, h: n.h, dpr: n.dpr });
      });
      ro.observe(host);
      setPlaying = (on) => worker?.postMessage({ type: on ? "play" : "pause" });
      stopFallback = () => ro.disconnect();
    };

    const canWorker = typeof Worker !== "undefined" && typeof OffscreenCanvas !== "undefined" && "transferControlToOffscreen" in HTMLCanvasElement.prototype;
    try {
      if (canWorker) startWorker();
      else startMainThread();
    } catch {
      worker?.terminate();
      worker = null;
      canvas?.remove();
      startMainThread();
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      setPlaying(visible && !document.hidden);
    });
    io.observe(host);
    const onVis = () => setPlaying(visible && !document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      disposed = true;
      stopFallback();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      worker?.terminate();
      canvas?.remove();
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#030304] ${className}`} />;
}
