/// <reference lib="webworker" />
/*
 * Draws the hero's Predictive Arc on an OffscreenCanvas, off the main thread.
 * Messages in:  init {canvas, options, w, h, dpr, animate} | resize {w, h, dpr} | play | pause
 * Renderer: arc-renderer.ts (ThreeUI, MIT, Copyright (c) 2026 Meng To).
 */
import { createArcRenderer, type ArcOptions } from "./arc-renderer";

type In =
  | { type: "init"; canvas: OffscreenCanvas; options: ArcOptions; w: number; h: number; dpr: number; animate: boolean }
  | { type: "resize"; w: number; h: number; dpr: number }
  | { type: "play" }
  | { type: "pause" };

const scope = self as unknown as DedicatedWorkerGlobalScope;
let renderer: ReturnType<typeof createArcRenderer> = null;
let animate = true;
let playing = false;
let raf = 0;
let last = 0;

const tick = (t: number) => {
  if (!renderer || !playing) return;
  // a frame the worker could not keep up with moves the wave further, so its speed stays the same
  const step = last ? Math.min(3, Math.max(1, Math.round((t - last) / 16.67))) : 1;
  last = t;
  renderer.render(step);
  raf = scope.requestAnimationFrame(tick);
};

const play = () => {
  if (!animate || playing || !renderer) return;
  playing = true;
  last = 0;
  raf = scope.requestAnimationFrame(tick);
};
const pause = () => {
  playing = false;
  if (raf) scope.cancelAnimationFrame(raf);
  raf = 0;
};

scope.onmessage = (e: MessageEvent<In>) => {
  const m = e.data;
  if (m.type === "init") {
    animate = m.animate;
    renderer = createArcRenderer(m.canvas, m.options);
    renderer?.resize(m.w, m.h, m.dpr);
    renderer?.render();
    play();
  } else if (m.type === "resize") {
    renderer?.resize(m.w, m.h, m.dpr);
    renderer?.render(0);
  } else if (m.type === "play") play();
  else if (m.type === "pause") pause();
};
