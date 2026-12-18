/*
 * Props for GeneratingOrb. The supplied entry file imports these helpers but they were not
 * included, so the types and both renderers here were written for CREO to match the demo's props.
 */
export type GeneratingOrbPlayback = "play" | "pause";

export interface GeneratingOrbOptions {
  /** Diameter in px. */
  size?: number;
  /** 0..2: how much inner shading gives the orb volume. */
  depth?: number;
  /** Swirl speed multiplier (1 = one slow turn every 8 s). */
  speed?: number;
  /** One text wave, in ms. */
  duration?: number;
  /** Delay between letters, in ms. */
  stagger?: number;
  /** Peak letter scale. */
  pop?: number;
  /** Letter opacity between pops. */
  restOpacity?: number;
  /** Text size multiplier. */
  textSize?: number;
  /** Letter spacing in em. */
  tracking?: number;
  text?: string;
  showText?: boolean;
  highlightColor?: string;
  haloColor?: string;
  coreColor?: string;
  haloColorAlt?: string;
  coreColorAlt?: string;
  textColor?: string;
  playback?: GeneratingOrbPlayback;
  className?: string;
  /** Accessible label; the orb is announced as a status. */
  label?: string;
}

export interface GeneratingOrbProps extends GeneratingOrbOptions {
  renderer?: "css" | "canvas";
}

export const ORB_DEFAULTS = {
  size: 240,
  depth: 1,
  speed: 1,
  duration: 2000,
  stagger: 100,
  pop: 1.15,
  restOpacity: 0.4,
  textSize: 1,
  tracking: 0,
  text: "Generating",
  showText: true,
  highlightColor: "#ffffff",
  haloColor: "#ad5fff",
  coreColor: "#471eec",
  haloColorAlt: "#d60a47",
  coreColorAlt: "#311e80",
  textColor: "#ffffff",
  playback: "play" as GeneratingOrbPlayback,
} satisfies Required<Omit<GeneratingOrbOptions, "className" | "label">>;
