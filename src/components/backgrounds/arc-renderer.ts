/*
 * Predictive Arc renderer, from ThreeUI (github.com/MengTo/threeui).
 * MIT License, Copyright (c) 2026 Meng To. See THREEUI-LICENSE.txt in the project root.
 *
 * A TypeScript port of predictiveArcRenderer. The picture is the same as the original; the
 * work per frame is much smaller so it never starves the page (and the cursor) of main-thread
 * time:
 *  - the maths that does not change per frame (each column's curve height, thickness and edge
 *    fade) is computed once per resize,
 *  - each frame computes one sin per column and one cos per row instead of two per dot,
 *  - only the rows inside the arc's glowing band are visited, not the whole height,
 *  - dot colours come from a lookup table instead of a new colour string per dot.
 * It runs in a Web Worker on an OffscreenCanvas (predictive-arc.worker.ts), with a main-thread
 * fallback in predictive-arc.tsx.
 */

export type ArcOptions = {
  mode: "dark" | "light";
  speed: number;
  spacing: number;
  dotSize: number;
  archHeight: number;
  thickness: number;
  brightness: number;
  hue: number;
  saturation: number;
};

export const PREDICTIVE_ARC_DEFAULTS: ArcOptions = {
  mode: "dark",
  speed: 1,
  spacing: 5,
  dotSize: 6,
  archHeight: 0.7,
  thickness: 1,
  brightness: 1,
  hue: 0,
  saturation: 1,
};

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Surface = HTMLCanvasElement | OffscreenCanvas;

const LUT = 128;

function buildLut(o: ArcOptions): string[] {
  const light = o.mode === "light";
  const out: string[] = [];
  for (let i = 0; i < LUT; i++) {
    const intensity = i / (LUT - 1);
    let r: number;
    let g: number;
    let b: number;
    if (light) {
      r = Math.min(255, 48 * intensity + 70 * Math.pow(intensity, 3));
      g = Math.min(255, 28 * intensity + 45 * Math.pow(intensity, 4));
      b = Math.min(255, 120 * intensity + 110 * Math.pow(intensity, 2));
      if (intensity > 0.7) {
        const boost = (intensity - 0.7) * 3.3;
        r = Math.min(255, r + 90 * boost);
        g = Math.min(255, g + 70 * boost);
        b = Math.min(255, b + 110 * boost);
      }
    } else {
      r = Math.min(255, 60 * intensity + 100 * Math.pow(intensity, 3));
      g = Math.min(255, 20 * intensity + 60 * Math.pow(intensity, 4));
      b = Math.min(255, 120 * intensity + 135 * Math.pow(intensity, 2));
      if (intensity > 0.7) {
        const boost = (intensity - 0.7) * 3.3;
        r = Math.min(255, r + 150 * boost);
        g = Math.min(255, g + 150 * boost);
        b = Math.min(255, b + 150 * boost);
      }
    }
    out.push(`rgb(${Math.floor(r * o.brightness)}, ${Math.floor(g * o.brightness)}, ${Math.floor(b * o.brightness)})`);
  }
  return out;
}

export function createArcRenderer(canvas: Surface, options: ArcOptions) {
  const ctx = canvas.getContext("2d", { alpha: false }) as Ctx | null;
  if (!ctx) return null;

  const light = options.mode === "light";
  const lut = buildLut(options);
  const bg = light ? "#eef1f6" : "#030303";
  let width = 1;
  let height = 1;
  let time = 0;

  // per-column constants, rebuilt on resize
  let cols = 0;
  let colX = new Float32Array(0);
  let colCurve = new Float32Array(0);
  let colThick = new Float32Array(0);
  let colFade = new Float32Array(0);
  let sinX = new Float32Array(0);
  let cosY = new Float32Array(0);

  const rebuild = () => {
    const s = options.spacing;
    cols = Math.ceil(width / s);
    const rows = Math.ceil(height / s);
    colX = new Float32Array(cols);
    colCurve = new Float32Array(cols);
    colThick = new Float32Array(cols);
    colFade = new Float32Array(cols);
    sinX = new Float32Array(cols);
    cosY = new Float32Array(rows);
    const centerX = width / 2;
    const archPeakY = height * 0.35;
    const archWidth = width * 1.5;
    const archHeight = height * options.archHeight;
    for (let c = 0; c < cols; c++) {
      const x = c * s;
      const normX = (x - centerX) / (archWidth / 2);
      colX[c] = x;
      colCurve[c] = archPeakY + normX * normX * archHeight;
      colThick[c] = (140 + (1 - Math.abs(normX)) * 80) * options.thickness;
      colFade[c] = Math.max(0, 1 - Math.pow(Math.abs(normX), 2.5));
    }
  };

  const resize = (w: number, h: number, dpr: number) => {
    width = Math.max(1, w);
    height = Math.max(1, h);
    const ratio = Math.min(dpr || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    rebuild();
  };

  /** Draw one frame. `step` scales how far the wave moves (2 when a frame was skipped). */
  const render = (step = 1) => {
    const s = options.spacing;
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
    time += 0.015 * options.speed * step;
    const rows = cosY.length;
    for (let c = 0; c < cols; c++) sinX[c] = Math.sin(colX[c] * 0.015 + time);
    for (let r = 0; r < rows; r++) cosY[r] = Math.cos(r * s * 0.02 + time);
    ctx.globalCompositeOperation = light ? "source-over" : "lighter";
    const dot = options.dotSize;
    for (let c = 0; c < cols; c++) {
      const thick = colThick[c];
      const curve = colCurve[c];
      const fade = colFade[c];
      if (fade <= 0) continue;
      const r0 = Math.max(0, Math.ceil((curve - thick) / s));
      const r1 = Math.min(rows - 1, Math.floor((curve + thick) / s));
      const wx = sinX[c];
      for (let r = r0; r <= r1; r++) {
        const y = r * s;
        const d = Math.abs(y - curve);
        if (d >= thick) continue;
        let intensity = 1 - d / thick;
        intensity = intensity * 0.7 + wx * cosY[r] * 0.3 * intensity;
        intensity *= fade;
        if (intensity <= 0.02) continue;
        const idx = intensity >= 1 ? LUT - 1 : (intensity * (LUT - 1) + 0.5) | 0;
        ctx.fillStyle = lut[idx];
        const size = dot * intensity;
        ctx.fillRect(colX[c], y, size, size);
      }
    }
    ctx.globalCompositeOperation = "source-over";
  };

  return { resize, render };
}
