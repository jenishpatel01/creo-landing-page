"use client";

import { useEffect, useRef } from "react";

/*
 * Pixel cat cursor: a port of cat-cursor.js from the supplied "pixl." landing-page
 * template (landing-page-violet-source-code.pdf). Sprites, colours, sizes and timing
 * are unchanged. React changes: it is mounted and cleaned up by an effect, it stays off
 * for touch and reduced motion, and the system cursor comes back while a modal <dialog>
 * is open (the dialog sits in the top layer, above this canvas).
 * Performance changes: the cat sits exactly on the pointer (the original eased toward it,
 * which trailed fast movements by ~50px) and is moved inside the pointer event itself;
 * button positions are measured only after the pointer moves or the page scrolls, not every frame.
 */

const SCALE = 2.5; // cat size
const NEAR = 55; // px from a button where the cat turns around
const LEAVE = 75; // px where it turns back to the front
const SLEEP = 4000; // ms without moving before it falls asleep
const COLORS: Record<string, string> = { k: "#111111", w: "#ffffff", b: "#8b5cf6", p: "#ff8fab", s: "#d9d6e8" };
const CLICKABLE = 'a, button, [role="button"], [role="tab"], summary, select, input[type="submit"], input[type="button"], [data-cat-hover]';

const HEAD = [
  "..k.......k.......",
  ".kbk.....kbk...bb.",
  ".kbbk...kbbk..bwb.",
  ".kwbbkkkbbwk..bb..",
  "kwwwbbbbbwwwk.b...",
  "kwwwwwwwwwwwkbb...",
  "kwkkwwwwwkkwkbk...",
  "kwkkwwwwwkkwkwk...",
  "kwwwwwpwwwwwkwk...",
  ".kwwwkwkwwwkwwk...",
  "..kkkkkkkkkwwwk...",
];
const EYES = {
  open: ["kwkkwwwwwkkwk", "kwkkwwwwwkkwk"],
  shut: ["kwwwwwwwwwwwk", "kwkkwwwwwkkwk"],
  happy: ["kwkkwwwwwkkwk", "kkwwkwwwkwwkk"],
};
const LEGS = {
  stand: ["..kwk.kwk.kwk.kwk.", "..kwk.kwk.kwk.kwk.", "..kkk.kkk.kkk.kkk."],
  walkA: ["..kwk..kwkkwk..kwk", ".kwk....kwwk....kw", ".kkk....kkkk....kk"],
  walkB: ["...kwkkwk..kwkkwk.", "...kwwk.....kwwk..", "...kkkk.....kkkk.."],
  sleep: ["..kwwwwwwwwwwwwk..", "..kwwwwwwwwwwwwkbb", "..kkkkkkkkkkkkkkk."],
};
const BACK = [
  "..kk.......kk..",
  ".kwwk.....kwwk.",
  ".kbwwk...kwwbk.",
  ".kbbwkkkkkwbbk.",
  "kwbbkkkkkkkbbwk",
  "kwwwbbbbbbbwwwk",
  "kwwwwbbbbbwwwwk",
  "kwwwwwwwwwwwwwk",
  ".kwwwwwwwwwwwk.",
  "..kkwwwwwwwkk..",
  "...kkkkkkkkk...",
  "..kwbbbbbbbwk..",
  "..kwwbbbbbwwk..",
  ".kwwwwwwwwwwwk.",
  ".kwwwwwwwwwwwk.",
  "kwwwwwwwwwwwwwk",
  "kwwwwwwwwwwwwwk",
  ".kkkkkkkkkkkkk.",
];
const TAILS = [
  ["....bb", "...bwb", "...bb.", "...b..", "..bb..", "bbb..."],
  [".....b", "....bw", "...bbb", "...b..", "..bb..", "bbb..."],
];
type Dir = "up" | "side" | "down";
// Small paws, drawn for a button on the left (mirrored for the right). tip = the toe that touches the pointer.
const PAWS: Record<Dir, { x: number; y: number; tip: [number, number]; art: string[] }> = {
  up: { x: -4, y: 6, tip: [2, 0], art: [".kkk....", "kwwwk...", "kwswk...", ".kwwk...", "..kwwk..", "...kwwk.", "....kkk."] },
  side: { x: -6, y: 10, tip: [0, 2], art: [".kkk....", "kwwwkkkk", "kswwwwww", "kwwwkkkk", ".kkk...."] },
  down: { x: -4, y: 11, tip: [2, 6], art: ["....kkk.", "...kwwk.", "..kwwk..", ".kwwk...", "kwswk...", "kwwwk...", ".kkk...."] },
};
const W = 96;
const H = 96;
const C = 48; // (C, C) on the canvas is the real pointer

export function CreoCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    const html = document.documentElement;

    const row = (s: string, x: number, y: number, flip = false) => {
      for (let i = 0; i < s.length; i++) {
        const col = COLORS[s[i]];
        if (col) {
          g.fillStyle = col;
          g.fillRect(flip ? 2 * C - 1 - (x + i) : x + i, y, 1, 1);
        }
      }
    };

    let mx = 0;
    let my = 0;
    let moved = 0;
    let happyUntil = 0;
    let pointing = false;
    let dir: Dir = "up";
    let flip = false;
    let clickAt = -1e9;
    let raf = 0;
    let active = false; // cat drawn + system cursor hidden
    let inside = true;

    const setActive = (on: boolean) => {
      if (on === active) return;
      active = on;
      html.classList.toggle("has-cat-cursor", on);
      c.style.opacity = on && inside ? "1" : "0";
    };

    const place = () => {
      c.style.transform = `translate3d(${mx - C * SCALE}px, ${my - C * SCALE}px, 0)`;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return setActive(false);
      mx = e.clientX;
      my = e.clientY;
      moved = performance.now();
      needNearest = true;
      place(); // move now, not on the next frame
      inside = true;
      if (!document.querySelector("dialog:modal")) setActive(true);
      if (active) c.style.opacity = "1";
    };
    const onLeave = () => {
      inside = false;
      c.style.opacity = "0";
    };

    // Clickable elements and their boxes. Boxes are re-measured only when something could have
    // moved them (scroll, resize, or every 250ms for animated layouts), never on an idle frame.
    let targets: Element[] = [];
    let rects: DOMRect[] = [];
    let scanned = -1e9;
    let measured = -1e9;
    let dirty = true;
    let needNearest = true;
    let last: ReturnType<typeof nearestNow> = null;
    const markDirty = () => {
      dirty = true;
      needNearest = true;
    };
    const nearestNow = (t: number) => {
      if (t - scanned > 1000) {
        targets = [...document.querySelectorAll(CLICKABLE)];
        scanned = t;
        dirty = true;
      }
      if (dirty || t - measured > 250) {
        rects = targets.map((el) => el.getBoundingClientRect());
        measured = t;
        dirty = false;
      }
      let best: { el: Element; px: number; py: number; d: number } | null = null;
      let bd = Infinity;
      for (let i = 0; i < targets.length; i++) {
        const el = targets[i];
        if ((el as HTMLButtonElement).disabled || !el.isConnected) continue;
        const r = rects[i];
        if (!r || !r.width || !r.height) continue;
        const px = Math.min(Math.max(mx, r.left), r.right);
        const py = Math.min(Math.max(my, r.top), r.bottom);
        const d = Math.hypot(px - mx, py - my);
        if (d < bd) {
          bd = d;
          best = { el, px, py, d };
        }
      }
      return best;
    };

    const onDown = (e: PointerEvent) => {
      if (!active) return;
      const now = performance.now();
      moved = now;
      if (pointing) {
        clickAt = now;
        (e.target as Element | null)?.closest?.(CLICKABLE)?.animate?.([{ scale: 1 }, { scale: 0.95 }, { scale: 1 }], { duration: 200, delay: 90 });
      } else happyUntil = now + 900;
    };

    // Paw offset during a click: pull back, tap, return.
    const reach = (dt: number) => (dt < 80 ? 2 : dt < 210 ? -2 : dt < 300 ? -1 : 0);

    const drawFront = (t: number) => {
      const ox = C - 2;
      const oy = C;
      const idle = t - moved;
      const asleep = idle > SLEEP;
      const eye = t < happyUntil ? EYES.happy : asleep || t % 3200 < 140 ? EYES.shut : EYES.open;
      const body = HEAD.slice();
      body[6] = eye[0] + body[6].slice(13);
      body[7] = eye[1] + body[7].slice(13);
      body.forEach((s, i) => row(s, ox, oy + i));
      const l = asleep ? LEGS.sleep : idle < 120 ? (t % 260 < 130 ? LEGS.walkA : LEGS.walkB) : LEGS.stand;
      l.forEach((s, i) => row(s, ox, oy + 11 + i));
      if (asleep) {
        const k = Math.floor(t / 600) % 3;
        ["bbbb", "..b.", ".b..", "bbbb"].forEach((s, i) => row(s, ox + 17 + k, oy - 6 - k * 3 + i));
      }
      if (t < happyUntil) {
        const up = Math.floor((900 - (happyUntil - t)) / 150);
        [".p.p.", "ppppp", ".ppp.", "..p.."].forEach((s, i) => row(s, ox + 4, oy - 6 - up + i));
      }
    };

    const drawBack = (t: number) => {
      const dt = t - clickAt;
      const p = PAWS[dir];
      const vx = dir === "side" ? 1 : 0.7;
      const vy = dir === "side" ? 0 : dir === "up" ? 0.7 : -0.7;
      const idle = dt > 300 && t % 900 > 600 ? 1 : 0; // little "look, there" nudge
      const off = dt < 300 ? reach(dt) : idle;
      // Body is placed so that the paw's toe sits on the pointer.
      const bx = C - p.x - p.tip[0];
      const by = C - p.y - p.tip[1];
      BACK.forEach((s, i) => row(s, bx, by + i, flip));
      TAILS[t % 900 < 450 ? 0 : 1].forEach((s, i) => row(s, bx + 14, by + 12 + i, flip));
      const ox = Math.round(off * vx);
      const oy = Math.round(off * vy);
      p.art.forEach((s, i) => row(s, bx + p.x + ox, by + p.y + oy + i, flip));
      if (dt > 90 && dt < 280) {
        // tap sparks
        const r = dt < 180 ? 4 : 6;
        [[-1, -1], [0, -1], [-1, 0], [1, -1], [-1, 1]].forEach(([a, b]) => row(dt < 180 ? "b" : "p", C + a * r, C + b * r, flip));
      }
    };

    let modalCheckAt = 0;
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (t - modalCheckAt > 200) {
        modalCheckAt = t;
        if (document.querySelector("dialog:modal")) setActive(false);
      }
      if (!active) return;
      const busy = t - clickAt < 300;
      if (needNearest || t - measured > 250) {
        last = nearestNow(t);
        needNearest = false;
      }
      const n = last;
      if (!busy) pointing = !!n && n.d < (pointing ? LEAVE : NEAR);
      if (pointing && n && !busy) {
        if (n.d < 3) {
          dir = "up";
          flip = false;
        } else {
          const dx = n.px - mx;
          const dy = n.py - my;
          if (Math.abs(dx) > 4) flip = dx > 0;
          const a = Math.atan2(dy, Math.abs(dx));
          dir = a < -0.45 ? "up" : a > 0.45 ? "down" : "side";
        }
      }
      c.dataset.pose = pointing ? "point" : t - moved > SLEEP ? "sleep" : "front";
      place();
      g.clearRect(0, 0, W, H);
      (pointing ? drawBack : drawFront)(t);
    };

    const onPref = () => {
      if (!fine.matches || reduce.matches) setActive(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", markDirty, { passive: true });
    window.addEventListener("resize", markDirty);
    window.addEventListener("pointerdown", onDown, true);
    html.addEventListener("mouseleave", onLeave);
    fine.addEventListener("change", onPref);
    reduce.addEventListener("change", onPref);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", markDirty);
      window.removeEventListener("resize", markDirty);
      window.removeEventListener("pointerdown", onDown, true);
      html.removeEventListener("mouseleave", onLeave);
      fine.removeEventListener("change", onPref);
      reduce.removeEventListener("change", onPref);
      html.classList.remove("has-cat-cursor");
    };
  }, []);

  return <canvas ref={canvasRef} className="cat-cursor" width={W} height={H} aria-hidden="true" style={{ width: W * SCALE, height: H * SCALE }} />;
}
