"use client";

import type { CSSProperties } from "react";
import styles from "./generating-orb.module.css";
import { ORB_DEFAULTS, type GeneratingOrbOptions } from "./types";

/** Orb drawn with layered CSS gradients; text letters pop in a staggered wave. */
export function GeneratingOrbCss(props: GeneratingOrbOptions) {
  const o = { ...ORB_DEFAULTS, ...props };
  const vars = {
    "--size": `${o.size}px`,
    "--depth": o.depth,
    "--speed": o.speed,
    "--duration": `${o.duration}ms`,
    "--stagger": `${o.stagger}ms`,
    "--pop": o.pop,
    "--rest": o.restOpacity,
    "--text-size": o.textSize,
    "--tracking": o.tracking,
    "--highlight": o.highlightColor,
    "--halo": o.haloColor,
    "--core": o.coreColor,
    "--halo-alt": o.haloColorAlt,
    "--core-alt": o.coreColorAlt,
    "--text": o.textColor,
  } as CSSProperties;

  return (
    <div
      role="status"
      aria-label={props.label ?? o.text}
      className={`${styles.root} ${o.playback === "pause" ? styles.paused : ""} ${props.className ?? ""}`}
      style={vars}
    >
      <span aria-hidden="true" className={styles.halo} />
      <span aria-hidden="true" className={styles.haloAlt} />
      <span aria-hidden="true" className={styles.orb}>
        <span className={styles.swirl} />
        <span className={styles.swirlAlt} />
        <span className={styles.shade} />
        <span className={styles.highlight} />
        <span className={styles.rim} />
      </span>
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
