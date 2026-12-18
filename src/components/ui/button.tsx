"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode, type PointerEvent as RPointerEvent } from "react";
import { Icon, type IconName } from "./icons";

type Variant = "ink" | "coral" | "paper" | "ghost" | "butter";

const FILL = "bg-grad text-white hover:brightness-110";
const PANEL = "bg-paper text-charcoal ring-1 ring-inset ring-[#a78bfa44] hover:text-[#c084fc]";
const VARIANTS: Record<Variant, string> = {
  ink: FILL,
  coral: FILL,
  butter: FILL,
  paper: PANEL,
  ghost: PANEL,
};

type Common = {
  children: ReactNode;
  variant?: Variant;
  icon?: IconName | null;
  size?: "md" | "lg";
  magnetic?: boolean;
  className?: string;
};

type AsLink = Common & { href: string; onClick?: never; type?: never };
type AsButton = Common & { href?: never; onClick: () => void; type?: "button" | "submit" };

/**
 * Pill-free rounded button with a magnetic pull on fine pointers. Renders an
 * in-page anchor when given `href`, otherwise a real <button>.
 */
export function Button(props: AsLink | AsButton) {
  const { children, variant = "ink", icon = "arrowRight", size = "md", magnetic = true, className = "" } = props;
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 });

  const onMove = (e: RPointerEvent) => {
    if (!magnetic || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.32);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const cls = [
    "notch group relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-mono font-bold",
    "transition-[filter,color] duration-200",
    size === "lg" ? "h-[52px] px-6 text-[0.86rem]" : "h-11 px-5 text-[0.8rem]",
    VARIANTS[variant],
    className,
  ].join(" ");

  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="relative grid size-5 place-items-center overflow-hidden">
          <Icon name={icon} size={15} className="transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-[130%]" />
          <Icon name={icon} size={15} className="absolute -translate-x-[130%] transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-0" />
        </span>
      )}
    </>
  );

  const motionProps = {
    style: { x: sx, y: sy },
    whileTap: { scale: 0.95 },
    onPointerMove: onMove,
    onPointerLeave: reset,
    className: cls,
  };

  if ("href" in props && props.href) {
    return (
      <motion.a ref={ref as React.Ref<HTMLAnchorElement>} href={props.href} {...motionProps}>
        {inner}
      </motion.a>
    );
  }
  const btn = props as AsButton;
  return (
    <motion.button ref={ref as React.Ref<HTMLButtonElement>} type={btn.type ?? "button"} onClick={btn.onClick} {...motionProps}>
      {inner}
    </motion.button>
  );
}
