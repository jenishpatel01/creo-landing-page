"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, type SectionId } from "@/lib/content";
import { Logo } from "@/components/brand/logo";
import { Icon } from "@/components/ui/icons";
import { useGetStarted } from "@/components/providers/get-started";
import { useSmoothScroll } from "@/components/providers/smooth-scroll";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<SectionId | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 });
  const { open } = useGetStarted();
  const scroll = useSmoothScroll();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section: whichever nav section crosses the middle band of the viewport.
  useEffect(() => {
    const els = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => {
      if (window.scrollY < window.innerHeight * 0.6) setActive(null);
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  // Mobile menu: lock scroll, close on Escape, keep focus inside.
  useEffect(() => {
    if (!menuOpen) return;
    scroll.stop();
    const toggle = toggleRef.current;
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
      if (e.key === "Tab" && menuRef.current) {
        const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a,button"));
        const all = toggle ? [toggle, ...items] : items;
        const i = all.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          all[all.length - 1]?.focus();
        } else if (!e.shiftKey && i === all.length - 1) {
          e.preventDefault();
          all[0]?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      scroll.start();
      const a = document.activeElement;
      if (!a || a === document.body || !a.isConnected) toggle?.focus();
    };
  }, [menuOpen, scroll]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Main"
        className={[
          "relative mx-auto flex h-[60px] items-center justify-between rounded-[16px] pl-5 pr-2 transition-[max-width,background-color,box-shadow] duration-700 ease-[var(--ease-out)]",
          "ring-1 backdrop-blur-xl backdrop-saturate-150",
          scrolled || menuOpen
            ? "max-w-[1080px] bg-[#0a0612d9] ring-[#a78bfa38] shadow-[inset_0_1px_0_rgb(255_255_255/0.07),0_18px_50px_-18px_rgb(0_0_0/0.95),0_10px_40px_-20px_rgb(168_85_247/0.5)]"
            : "max-w-[1200px] bg-[#0a061259] ring-[#a78bfa1f] shadow-[inset_0_1px_0_rgb(255_255_255/0.05)]",
        ].join(" ")}
      >
        {/* top sheen */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(216_180_254/0.6),transparent)]" />
        {/* reading progress */}
        <motion.span
          aria-hidden="true"
          style={{ scaleX: progress }}
          className={`pointer-events-none absolute inset-x-4 bottom-0 h-[2px] origin-left rounded-full bg-grad shadow-[0_0_12px_rgb(168_85_247/0.9)] transition-opacity duration-500 ${scrolled && !menuOpen ? "opacity-100" : "opacity-0"}`}
        />

        <a href="#top" className="group flex items-center gap-2.5 rounded-xl" aria-label="CREO home">
          <span className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-105">
            <Logo />
          </span>
          <span className="hidden rounded-full bg-[#a855f71f] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#d8b4fe] ring-1 ring-[#a855f740] xl:inline">Beta</span>
        </a>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex" onMouseLeave={() => setHovered(null)}>
          {NAV_LINKS.map((l) => {
            const on = active === l.id;
            return (
              <li key={l.id} className="relative">
                <a
                  href={`#${l.id}`}
                  aria-current={on ? "true" : undefined}
                  onMouseEnter={() => setHovered(l.id)}
                  onFocus={() => setHovered(l.id)}
                  onBlur={() => setHovered(null)}
                  className={`relative z-10 block px-4 py-2 font-mono text-[13px] transition-colors duration-300 ${on || hovered === l.id ? "text-white" : "text-charcoal/70"}`}
                >
                  {l.label}
                </a>
                {hovered === l.id && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-[10px] bg-[#ffffff0f] ring-1 ring-inset ring-[#a78bfa2e]"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                )}
                {on && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-[3px] left-1/2 h-[3px] w-5 -translate-x-1/2 rounded-full bg-grad shadow-[0_0_10px_2px_rgb(168_85_247/0.7)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => open({ intent: "signin" })}
            className="hidden h-10 rounded-[10px] px-4 font-mono text-[13px] font-bold text-charcoal/80 transition-colors hover:bg-[#ffffff0d] hover:text-white sm:block"
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => open()}
            className="notch group relative hidden h-11 items-center gap-2 overflow-hidden bg-grad px-5 font-mono text-[13px] font-bold text-white shadow-[0_8px_24px_-8px_rgb(168_85_247/0.9)] transition hover:brightness-110 sm:inline-flex"
          >
            {/* shine sweep */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.45),transparent)] transition-transform duration-700 ease-[var(--ease-out)] group-hover:translate-x-[420%]" />
            <span className="relative">Get started</span>
            <Icon name="arrowUpRight" size={16} className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          <button
            ref={toggleRef}
            type="button"
            className="notch grid size-11 place-items-center bg-grad text-white lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={menuOpen ? "x" : "m"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <Icon name={menuOpen ? "close" : "menu"} />
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 top-[84px] bottom-3 overflow-hidden rounded-[18px] bg-[#0a0612f2] ring-1 ring-[#a78bfa38] backdrop-blur-xl lg:hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(124_58_237/0.45),transparent)] blur-2xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 size-80 rounded-full bg-[radial-gradient(closest-side,rgb(240_171_252/0.2),transparent)] blur-2xl" />
            <div className="relative flex h-full flex-col justify-between overflow-y-auto p-6">
              <ul className="grid gap-1">
                {NAV_LINKS.map((l, i) => (
                  <motion.li key={l.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.05 }}>
                    <a
                      href={`#${l.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active === l.id ? "true" : undefined}
                      className={`group flex items-baseline justify-between border-b border-[#a78bfa26] py-4 font-display text-[clamp(18px,6vw,28px)] uppercase leading-none transition-colors ${active === l.id ? "text-[#d8b4fe]" : ""}`}
                    >
                      <span className="transition-transform duration-300 group-active:translate-x-1">{l.label}</span>
                      <span className="label text-charcoal/50">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 flex items-end justify-between gap-4">
                <div className="grid flex-1 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      open();
                    }}
                    className="notch bg-grad py-3.5 font-mono font-bold text-white"
                  >
                    Get started
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      open({ intent: "signin" });
                    }}
                    className="notch bg-[#ffffff0a] py-3.5 font-mono font-bold ring-1 ring-inset ring-[#a78bfa44]"
                  >
                    Sign in
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
